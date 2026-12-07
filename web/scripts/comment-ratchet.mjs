import { execFileSync } from "node:child_process"
import { readFileSync, writeFileSync, existsSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { parse, babelParse } from "vue/compiler-sfc"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const baselinePath = join(root, "comment-baseline.json")
const SOURCES = /\.(ts|mts|js|mjs|vue|scss|css)$/
const SKIPPED = /^public\//
const DIRECTIVE = new RegExp(
  [
    "^(//|/\\*+|<!--)\\s*(",
    "eslint-(disable|enable|env)|global\\s|globals\\s|",
    "@ts-(expect-error|ignore|nocheck|check)|/\\s*<reference\\s|",
    "prettier-ignore|stylelint-(disable|enable)|",
    "[#@]__(PURE|NO_SIDE_EFFECTS)__|@vite-ignore|webpack[A-Z]|",
    "(v8|c8|istanbul) ignore|!|@license|@preserve|@jsx",
    ")",
  ].join(""),
)

function sourceFiles() {
  const listed = execFileSync("git", ["ls-files", "-co", "--exclude-standard"], { cwd: root, encoding: "utf8" })
  return listed
    .split("\n")
    .filter((file) => SOURCES.test(file) && !SKIPPED.test(file) && existsSync(join(root, file)))
    .sort()
}

function lineAt(source, offset) {
  let line = 1
  for (let i = 0; i < offset; i++) if (source.charCodeAt(i) === 10) line++
  return line
}

function scriptComments(code, base, found) {
  const ast = babelParse(code, { sourceType: "module", plugins: ["typescript"], errorRecovery: true })
  for (const comment of ast.comments ?? []) {
    found.push({ offset: base + comment.start, text: code.slice(comment.start, comment.end) })
  }
}

function styleComments(code, base, found) {
  let i = 0
  while (i < code.length) {
    const char = code[i]
    const next = code[i + 1]
    if (char === '"' || char === "'") {
      i++
      while (i < code.length && code[i] !== char) i += code[i] === "\\" ? 2 : 1
      i++
    } else if (code.startsWith("url(", i) && !/^\s*['"]/.test(code.slice(i + 4))) {
      const end = code.indexOf(")", i)
      i = end < 0 ? code.length : end + 1
    } else if (char === "/" && next === "*") {
      const close = code.indexOf("*/", i + 2)
      const end = close < 0 ? code.length : close + 2
      found.push({ offset: base + i, text: code.slice(i, end) })
      i = end
    } else if (char === "/" && next === "/") {
      const newline = code.indexOf("\n", i)
      const end = newline < 0 ? code.length : newline
      found.push({ offset: base + i, text: code.slice(i, end) })
      i = end
    } else {
      i++
    }
  }
}

function templateComments(node, found) {
  if (!node) return
  if (node.type === 3) found.push({ offset: node.loc.start.offset, text: node.loc.source })
  for (const child of node.children ?? []) templateComments(child, found)
  for (const branch of node.branches ?? []) templateComments(branch, found)
}

function commentsIn(file) {
  const source = readFileSync(join(root, file), "utf8")
  const found = []
  if (file.endsWith(".vue")) {
    const { descriptor } = parse(source, { filename: file })
    for (const block of [descriptor.script, descriptor.scriptSetup]) {
      if (block) scriptComments(block.content, block.loc.start.offset, found)
    }
    if (descriptor.template) templateComments(descriptor.template.ast, found)
    for (const block of descriptor.styles) styleComments(block.content, block.loc.start.offset, found)
    const blocks = [descriptor.script, descriptor.scriptSetup, descriptor.template, ...descriptor.styles].filter(Boolean)
    for (const match of source.matchAll(/<!--[\s\S]*?-->/g)) {
      const inside = blocks.some((block) => match.index >= block.loc.start.offset && match.index < block.loc.end.offset)
      if (!inside) found.push({ offset: match.index, text: match[0] })
    }
  } else if (/\.(scss|css)$/.test(file)) {
    styleComments(source, 0, found)
  } else {
    scriptComments(source, 0, found)
  }
  return found
    .filter((comment) => !DIRECTIVE.test(comment.text))
    .map((comment) => ({ line: lineAt(source, comment.offset), text: comment.text.split("\n")[0] }))
    .sort((a, b) => a.line - b.line)
}

function readBaseline() {
  return existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, "utf8")) : {}
}

function writeBaseline(counts) {
  const sorted = Object.fromEntries(
    Object.entries(counts)
      .filter(([, count]) => count > 0)
      .sort(([a], [b]) => a.localeCompare(b)),
  )
  writeFileSync(baselinePath, `${JSON.stringify(sorted, null, 2)}\n`)
}

const [mode, ...paths] = process.argv.slice(2)
const baseline = readBaseline()
const current = Object.fromEntries(sourceFiles().map((file) => [file, commentsIn(file)]))
const total = Object.values(current).reduce((sum, comments) => sum + comments.length, 0)

if (mode === "--update") {
  const lowered = {}
  for (const [file, allowed] of Object.entries(baseline)) {
    lowered[file] = Math.min(allowed, current[file]?.length ?? 0)
  }
  writeBaseline(lowered)
  console.log(`comment-ratchet: baseline lowered where counts fell (${total} comments in web/).`)
} else if (mode === "--accept") {
  if (paths.length === 0) {
    console.error("comment-ratchet: --accept needs the files to accept, relative to web/.")
    process.exit(2)
  }
  for (const file of paths) {
    if (!(file in current)) {
      console.error(`comment-ratchet: ${file} is not a source file under web/.`)
      process.exit(2)
    }
    baseline[file] = current[file].length
  }
  writeBaseline(baseline)
  console.log(`comment-ratchet: accepted ${paths.join(", ")}.`)
} else if (mode === undefined) {
  const risen = []
  const fallen = []
  for (const [file, comments] of Object.entries(current)) {
    const allowed = baseline[file] ?? 0
    if (comments.length > allowed) risen.push({ file, allowed, comments })
    if (comments.length < allowed) fallen.push({ file, allowed, count: comments.length })
  }
  for (const [file, allowed] of Object.entries(baseline)) {
    if (!(file in current)) fallen.push({ file, allowed, count: 0 })
  }
  for (const { file, allowed, comments } of risen) {
    console.error(`${file}: ${comments.length} comments, ${allowed} allowed`)
    for (const comment of comments) console.error(`  ${file}:${comment.line}  ${comment.text}`)
  }
  for (const { file, allowed, count } of fallen) {
    console.error(`${file}: ${count} comments, baseline still says ${allowed}`)
  }
  if (risen.length > 0) {
    console.error("\ncomment-ratchet: comments were added. Remove them; a reason worth keeping goes in docs/adr/.")
    console.error("Framework-generated boilerplate may be kept with: npm run lint:comments -- --accept <file>")
  }
  if (fallen.length > 0) {
    console.error("\ncomment-ratchet: the baseline is out of date. Run: npm run lint:comments -- --update")
  }
  if (risen.length > 0 || fallen.length > 0) process.exit(1)
  console.log(`comment-ratchet: ok (${total} comments in web/, none above baseline).`)
} else {
  console.error("usage: comment-ratchet.mjs [--update | --accept <file>...]")
  process.exit(2)
}
