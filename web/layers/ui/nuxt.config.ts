import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import type { Plugin } from "vite"

const styles = fileURLToPath(new URL("./assets/styles", import.meta.url))

// Every component style block gets the mixins, namespaced. They emit no CSS
// until included. The global sheet imports what it needs itself.
const mixins = [
  `@use "${styles}/typography/roles" as type;`,
  `@use "${styles}/mixins/mq";`,
  `@use "${styles}/mixins/interactive";`,
  `@use "${styles}/mixins/layout";`,
].join("\n")

const icons = fileURLToPath(new URL("./icons", import.meta.url))

// Icons are inlined as markup, so each is checked as it is loaded: one drawn
// on another grid would render at the wrong scale without any error.
const iconGrid: Plugin = {
  name: "ui-icon-grid",
  enforce: "pre",
  load(id) {
    if (!id.startsWith(icons) || !id.endsWith(".svg?raw")) return
    const file = id.slice(0, -"?raw".length)
    const svg = readFileSync(file, "utf8").trim()
    if (!/<svg[^>]*\sviewBox="0 0 24 24"/.test(svg)) {
      this.error(`${file} must have viewBox="0 0 24 24"`)
    }
    return `export default ${JSON.stringify(svg)}`
  },
}

export default defineNuxtConfig({
  css: [`${styles}/index.scss`],
  vite: {
    plugins: [iconGrid],
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: (source: string, filename: string) =>
            filename.startsWith(styles) ? source : `${mixins}\n${source}`,
        },
      },
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        { name: "theme-color", content: "#0b1d28" },
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap",
        },
      ],
    },
  },
})
