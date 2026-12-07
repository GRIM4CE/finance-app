# Plan: update balances and upload transaction sheets

**What we will do:**
- **Rails 1, record a balance:** `POST /accounts/:account_id/balances { amount_cents, recorded_on }` replaces that account's balance for that date if one exists (today a second save for the same day is a 422) and returns it with `difference_cents` from the existing `Balance#difference_cents`. Files: `config/routes.rb`, a new `account_balances_controller.rb`, tests.
- **Rails 2, parse a sheet:** one parser class per bank format in `api/app/models/importers/`, each naming the header row it recognises and turning a row into `occurred_on`, `amount_cents`, `description`, and a running balance when the file has one. First parser: Schwab checking CSV. Adds `gem "csv"` (no longer bundled with Ruby 4).
- **Rails 3, upload:** `POST /accounts/:account_id/imports` (multipart `file`) picks the parser whose headers match, then in one database transaction saves the `Import` (SHA-256 `checksum`, so the same file twice is refused), its entries, and a `Balance` on the last date when the file carries one. Each entry gets an `external_id` derived from date, amount, description and its position among identical rows that day, so overlapping exports add nothing twice. Returns `{ import, created, skipped }`. An entry whose description matches a `PayeeAlias` pattern gets that payee. `DELETE /imports/:id` already removes an import's entries and balances; `GET /imports` gains `account` and `entries_count`.
- **Nuxt, balances:** in `layers/portfolio`, an account row opens a dialog (reusing `DDialog`) to enter a balance and date; after saving it shows the difference from the transactions for ledger accounts. New `server/api/portfolio/accounts/[id]/balances.post.ts`.
- **Nuxt, imports:** page `/transactions/import` in `layers/transactions`: pick an account and a file, see how many rows were added and skipped, and a list of past imports with Remove. Nitro forwards the multipart body untouched; `rails()` gains a raw-body pass-through.

**Out of scope:** XLSX, OFX and PDF files; a column-mapping screen for unknown formats; brokerage holdings and share lots; setting categories on import; the Overview "missing monthly imports" snippet; suggested pretty names (`payee-suggestions.md`); syncing with a bank.

**Risks:** a bank that rewords a description between two exports of the same day makes the derived `external_id` differ, so that row imports twice; removing the import and uploading again is the recovery.

**What we gain:** new months of transactions and fresh balances can be added from the app instead of from seeds, stale balances can be cleared from Portfolio, and aliases finally name new transactions as they arrive.

**Open questions / assumptions:** Which bank's file comes first, and can a real export be put in `api/test/fixtures/files/` with the amounts changed (no parser is written from a guessed header row)? Who writes the Rails steps this time: the owner one step at a time as before, or Claude? Assumes uploads are small enough to parse during the request; no project-conventions skill found; `web/CLAUDE.md` and ADR 0004 apply.

**Rejected alternative:** parsing the sheet in the Nuxt server route and posting entries one by one: it puts a model rule in Nitro against ADR 0004 and a failure halfway leaves a partial import.

**Done when:**
- [ ] Saving a balance for an account from Portfolio updates its figure and clears it from the stale list; saving again the same day replaces it
- [ ] Uploading a Schwab checking CSV adds its transactions to the chosen account and reports added and skipped counts
- [ ] Uploading the same file again is refused; uploading an overlapping date range adds only the new rows
- [ ] A file with unrecognised headers is refused with a message naming the supported formats, and nothing is saved
- [ ] An imported row whose description matches an alias shows its pretty name
- [ ] Removing an import removes its transactions and its balance
- [ ] `bin/rails test`, `bin/rubocop` and `npx nuxt build` pass
