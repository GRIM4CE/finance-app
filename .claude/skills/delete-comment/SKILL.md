---
name: delete-comment
description: Remove code comments in this repo the way the comment audit set up - delete, move reasons to docs/adr, keep Rails boilerplate, keep the ratchet green. Use when the comment ratchet fails, when asked to clean up or delete comments here, or before committing code that picked up comments.
---

# Delete comment (finance-app)

This repo follows the `comment-cleaner` process: a comment is a tautology or
stale (delete), an excuse (delete, file an issue for the hack), or a decision
record (move to an ADR, then delete). This file records what is specific here.

## Scope

| Area | Rule |
| --- | --- |
| `web/` (`.ts`, `.vue`, `.scss`) | No comments. The one allowed is the Nuxt scaffold link on line 1 of `web/nuxt.config.ts`. |
| `api/` (Ruby) | **Rails-generated boilerplate stays**, including scaffold comments in controllers, config, `bin/` and tests. The owner reads them to learn Rails. Never delete one. Only comments added on top of what a generator wrote are removed. |
| Not checked | YAML, Dockerfiles, ERB, `.gitignore`, `mise.toml`, `db/*schema.rb`, anything git ignores. |

Directives are not comments: shebangs, `frozen_string_literal` and other magic
comments, `rubocop:disable`, `eslint-disable`, `@ts-expect-error`,
`prettier-ignore`, `stylelint-disable`. Both checks exempt them.

## Where things go

- **ADRs:** `docs/adr/`, numbered `NNNN-kebab-title.md`, in the Context /
  Decision / Consequences / Where form. Add the row to `docs/adr/README.md`.
  Prefer extending a related ADR over writing a new one. A rule already in
  `web/CLAUDE.md` is referenced, not repeated.
- **Issues:** GitHub, `GRIM4CE/finance-app`, no labels in use. `gh` was not
  installed when this was set up; when it is missing, add the issue to
  `docs/issues/comment-cleaner.md` and say so.

## The ratchet

Per-file counts; a file not in the baseline is at zero.

| | web | api |
| --- | --- | --- |
| Check | `cd web && npm run lint:comments` | `cd api && bin/comment-ratchet` |
| Script | `web/scripts/comment-ratchet.mjs` | `api/bin/comment-ratchet` |
| Baseline | `web/comment-baseline.json` | `api/.comment-baseline.json` |
| Lower the baseline after deleting | `npm run lint:comments -- --update` | `bin/comment-ratchet --update` |
| Keep a generator's boilerplate | `npm run lint:comments -- --accept <file>` | `bin/comment-ratchet --accept <file>` |

- The check fails when a file has more comments than its baseline, and when it
  has fewer (the baseline is out of date; run `--update`).
- `--update` only lowers. `--accept` is the only way a count goes up, and it is
  for files a framework generator just wrote (`bin/rails g scaffold …`), run by
  the owner or with their say-so. It is not for comments written by hand or by
  Claude.
- The api check is a step in `api/.github/workflows/ci.yml`. GitHub does not
  run workflows from `api/.github`, and `web/` has no CI, so today both checks
  run only when someone runs them.

## Steps

1. Run both checks to see what is over.
2. For each comment, read the code beneath it and categorise it.
3. Delete the comment and nothing else: no renames or reformatting in the same
   change.
4. Run `--update` if a count fell, then both checks, then `bin/rubocop` in
   `api/` and `npx nuxt build` in `web/`.
