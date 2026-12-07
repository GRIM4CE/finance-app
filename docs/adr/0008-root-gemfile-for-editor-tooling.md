# 0008. A root Gemfile exists for editor tooling

Date: 2026-12-07 (recorded from a code comment; the decision predates this file)
Status: Accepted

## Context

The repository root is opened in the editor as a folder, not through a
workspace file. The Rails app lives in `api/` with its own `Gemfile`. Ruby LSP
(format on save) looks for a bundle at the folder that was opened and finds
none at the root.

## Decision

The root has a one-line `Gemfile` that does `eval_gemfile` on `api/Gemfile`,
and `Gemfile.lock` at the root is a symlink to `api/Gemfile.lock`. They exist
for editor tooling only. The app itself uses `api/Gemfile`.

## Consequences

- Deleting the root `Gemfile` or the symlink as "duplicates" breaks format on
  save when the root is open.
- Gems are added in `api/Gemfile`, never at the root.

## Where

- `Gemfile`, `Gemfile.lock` (symlink), `.vscode/settings.json`
