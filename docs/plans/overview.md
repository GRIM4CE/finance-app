# Overview page: what is built and what is waiting

`/` is the Overview: one snippet per area of the app, each linking to its full
page. A snippet is only built once Rails returns what it needs. Per the rule in
`web/CLAUDE.md`, a gap in the API is a blocker, so nothing below is worked
around in the Nuxt server routes.

## Built

| Snippet | Source | Links to |
| --- | --- | --- |
| Balances that need an update (older than 30 days), with the oldest | `GET /accounts` | Portfolio |

## Waiting on Rails

| Snippet | What the page would show | What Rails needs first |
| --- | --- | --- |
| Monthly net | Income, spending and net for the current month, and the change from last month | An endpoint that returns income, spending and net for a month, per currency. The rule (transfers excluded, a refund lowers spending) currently lives in the Nuxt transactions route and should move into Rails with it, so both pages read one definition. |
| Monthly savings | Amount saved this month and the savings rate | A definition first (see below), then a figure from Rails. If savings is "net divided by income", it comes free with the monthly net endpoint. |
| Missing monthly imports | Which accounts have no import for the current month | Rails does not know which period an import covers or which accounts are expected to import monthly. `imports` has only `account_id`, `parser`, `filename`, `checksum`. Needs a period on each import (or one derived from its entries) and an endpoint listing accounts with no import for a month. |
| Uncategorized transactions | How many entries have no category | A count from Rails. `GET /entries?uncategorized=true` returns the rows themselves, and the page should not fetch rows to count them. |
| Financial health | One or more headline indicators | A definition first (see below). Each indicator is a model rule, so it is computed in Rails. |

## Waiting on a decision

- **Monthly savings:** is it income minus spending, or the change in the
  balance of savings accounts over the month? They can differ a lot.
- **Financial health:** which indicators? Candidates: savings rate, months of
  spending covered by cash, debt as a share of assets, net worth trend.
- **Which month is "current":** the calendar month, or the latest month with
  entries (what Transactions opens on)? Today those are far apart because the
  latest entries are from July 2026.

## Waiting on other pages

Activity, Planning and Stocks are placeholders. Each gets an Overview snippet
when its page exists.

## Not shown, on purpose

- Net worth. It stays on Portfolio only; the owner does not want it on the
  page the app opens on.
