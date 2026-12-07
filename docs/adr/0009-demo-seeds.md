# 0009. Demo seeds are re-runnable and exercise the ledger's rules

Date: 2026-12-07 (recorded from code comments; the decisions predate this file)
Status: Accepted

## Context

`api/db/seeds/demo/` holds made-up data: two users, their accounts, and six
months of entries ending today. It is loaded by `db:seed` unless
`db/seeds/private/` exists.

## Decision

- **Safe to re-run.** Every demo entry has a fixed `external_id`, and the
  random amounts come from `Random.new(42)`, so a second run finds the same
  entries instead of adding more.
- **The set shows each rule of the ledger once**, so a page can be checked
  against it:
  - paychecks twice a month; interest monthly; dividends quarterly
  - each person moves money into the joint account, and bills are paid from it
  - subscriptions and everyday spending go on the card
  - paying the card is one transfer and therefore two entries, one in each
    account
  - a refund is a positive amount in a spending category
- **Shapes.** An account row is `name, kind, subtype, currency, institution,
  owners, archived (epoch ms)`. The payees table maps a payee name to
  `[ category, raw descriptions as a bank would print them ]`; the raw
  descriptions become payee aliases.

## Consequences

- An entry added to the demo set needs its own fixed `external_id`, or
  re-running the seeds duplicates it.
- `balances.rb` is empty: the demo set has no balance snapshots yet. See the
  issues list.

## Where

- `api/db/seeds/demo/accounts.rb`, `entries.rb`, `balances.rb`
