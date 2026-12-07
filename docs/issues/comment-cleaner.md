# Issues from the comment audit of 2026-12-07

`gh` is not installed on this machine, so these could not be filed on
`GRIM4CE/finance-app`. File each one and delete it from this list.

## 1. The demo seed set has no balances

- **Where:** `api/db/seeds/demo/balances.rb` (the whole file)
- **Deleted comment:** `# Demo balances will be added here.`
- **What is wrong:** The file is a placeholder. The demo set seeds users,
  accounts, categories, payees and six months of entries, but no balance
  snapshots. The README describes balances as part of the model ("the current
  balance is the latest snapshot plus later entries") and lists the demo set
  without them, so a fresh `db:setup` shows every account with no recorded
  balance, and the stale-balance notice on the Overview page counts all of
  them.
- **Proper fix:** Seed at least one dated `Balance` per demo account, re-runnable
  like the entries (see `docs/adr/0009-demo-seeds.md`), with one account left
  more than 30 days old so the stale state is still visible. Or, if the demo set
  is meant to have none, delete the empty file and the line that loads it.
