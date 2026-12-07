# Plan: edit transactions, pretty names and category colours

**What we will do:**
- **Rails 1, entry JSON:** `EntriesController#show` and `#update` render the same nested `account`, `category`, `payee` as `#index` (one private `entry_json` method). `entry_params` already permits `category_id` and `payee_id`, so `PATCH /entries/:id` needs nothing else.
- **Rails 2, aliases:** `resources :payees do resources :aliases, only: %i[create destroy], controller: "payee_aliases" end`. `POST /payees/:payee_id/aliases { pattern }` saves a `PayeeAlias` and, in the model, sets that payee on every entry whose `description` equals `pattern` (exact match). The `payee_aliases` table and model already exist; nothing uses them yet.
- **Rails 3, payee reads:** `GET /payees?q=` filters by name and adds `entries_count`; `GET /payees/:id` adds `aliases: [{ id, pattern }]` and `descriptions: [{ description, count }]` (the distinct bank descriptions of its entries). Tests for 1 to 3 in `api/test/controllers/`.
- **Nuxt, transactions layer:** a row opens an edit panel (pretty name picker with "create new", category select, "use this name for every transaction with this description"); `server/api/transactions/[id].patch.ts` and `payees` routes forward to Rails; pages `/transactions/payees` and `/transactions/payees/[id]` list a pretty name's messy names. `layers/shared/server/utils/rails.ts` gains `method` and `body`.
- **Category colours:** Rails 4: `add_column :categories, :color_slot, :string` holding a theme slot key such as `series-3` (never a colour value), validated against the allowed keys with `allow_nil`, permitted in `category_params`, and returned by `/categories` and in `summary`'s `by_category`. Nuxt: a page at `/settings/categories` showing each category beside the theme's `--series-*` swatches; `layers/activity/server/utils/buildActivity.ts` uses the stored slot and falls back to the id-derived one when it is null.

**Out of scope:** fuzzy matching of messy names (`MEIJER #231` and `#431`), applying a category to every transaction of a payee, creating or renaming categories, splitting a transaction, making imports apply aliases.

**Risks:** an exact-match alias renames every entry sharing that description, including ones named by hand earlier, and does nothing for descriptions that embed a date or store number.

**What we gain:** names and categories can be fixed where they are seen, a fix made once sticks to every identical description, and Uncategorized (10% of 2026 spending, 26% of income) can be worked down.

**Open questions / assumptions:** Decided 2026-12-07: colours are stored as a theme slot per category in Rails (a hand-edited mapping file in `layers/ui` was the option not taken). The owner writes every Rails step themselves, one at a time, with before/after code and a check for each; Nuxt work waits on the Rails step it needs. Assumes an alias overwrites existing pretty names on matching entries; no project-conventions skill found, `web/CLAUDE.md` rules apply.

**Rejected alternative:** keeping colour choices in the browser's localStorage: no backend change, but the phone and laptop would disagree and clearing site data loses them.

**Done when:**
- [ ] Changing a transaction's pretty name or category persists and the list shows it without a reload
- [ ] Ticking "use for every transaction with this description" renames all exact matches and the alias appears on the payee page
- [ ] A payee page lists every messy description under that pretty name with counts
- [ ] A category's colour chosen in settings shows on the Spending and Income donuts on any device; a category with none keeps its current colour
- [ ] `bin/rails test` passes with new tests for entry JSON, alias creation, payee reads and `color_slot`; `npx nuxt build` succeeds
