# 0004. Rails decides what counts; Nitro routes only arrange

Date: 2026-12-07 (recorded from code comments; the decisions predate this file)
Status: Accepted

## Context

Every page is fed by a Nitro server route that calls the Rails API. The rule
that a gap in the API is a blocker, not something to work around, is in
`web/CLAUDE.md`. This record holds what the routes rely on Rails for and the
arranging rules they own, which used to be comments beside the code.

## Decision

**One way in.** Every server route calls Rails through `rails()`, so the base
URL (`runtimeConfig.apiBase`) is read in one place.

**What Rails decides** (the routes must not recompute it):

- `GET /entries/summary` totals one date range, one currency and one kind.
  Transfers are left out, a refund lowers spending, and uncategorized entries
  go by their sign. `spending` and `income` are both positive; `count` and the
  breakdowns describe the kind that was asked for.
- It totals one currency at a time, so the Transactions route asks for the
  month once per currency in use.
- `GET /entries?month=…` returns entries already filtered and sorted newest
  first. `GET /entries/months` returns every month that has entries, oldest
  first.

**What the routes arrange:**

- *Opening period.* Transactions opens on the latest month with entries when no
  month, or a malformed one, is asked for. An Activity period with no key opens
  on the latest month with entries, and the arrows stop at the earliest and
  latest.
- *Switching.* Switching between Spending and Income keeps the period, so the
  two can be compared like for like. Switching the kind of period drops `at`,
  so the new one opens on the latest data.
- *Comparison.* A period is compared with the one before it; year to date is
  compared with the same days a year earlier; "all time" has no comparison. A
  row absent from the earlier period shows no change.
- *Breakdown.* Rows are largest first. A row that nets out against the total,
  such as a refund, has no share and draws no bar. The chart names the five
  largest categories and folds the rest into "Other"; a row at or below zero
  has no slice, so fractions are of what is drawn.
- *Totals.* A currency with no income or spending in the month has no row.
- *Currency order.* Currencies with the most accounts come first, so the main
  currency leads every list.
- *Stale balances.* A balance needs an update when it is more than 30 days old
  or was never recorded. One that was never recorded has waited longest of
  all: its `null` date sorts as the empty string, ahead of every real date.

## Consequences

- The 30-day rule lives in Nitro (`isStaleBalance`). If Rails ever needs it,
  it moves to Rails; it is not copied. (Inferred from the rule in
  `web/CLAUDE.md`; no comment said so.)
- A change to how Rails counts a refund or a transfer changes every total
  without touching `web/`.

## Where

- `web/layers/shared/server/utils/rails.ts`, `web/layers/shared/server/utils/balances.ts`
- `web/layers/transactions/server/api/transactions.get.ts`,
  `web/layers/transactions/server/utils/buildTransactions.ts`
- `web/layers/activity/server/utils/activityPeriod.ts`,
  `web/layers/activity/server/utils/buildActivity.ts`,
  `web/layers/activity/components/ActivityView.vue`
- `web/layers/overview/server/utils/buildOverview.ts`,
  `web/layers/portfolio/server/utils/buildPortfolio.ts`
- `api/app/controllers/entries_controller.rb` (`summary`, `months`)
