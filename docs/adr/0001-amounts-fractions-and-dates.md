# 0001. Amounts are integer minor units, fractions are 0 to 1, dates are read as UTC

Date: 2026-12-07 (recorded from code comments; the decisions predate this file)
Status: Accepted

## Context

Money, shares and calendar dates cross three boundaries: Postgres to Rails,
Rails to the Nitro routes, Nitro to the page. Each boundary is a chance for a
float, a sign or a time zone to change a figure.

## Decision

- **Amounts are integer minor units** (cents) plus a currency code, never
  floats, from the database to the formatter. Only `formatMoney` divides.
- **Signs.** An entry is negative for money out and positive for money in. An
  account balance from `GET /accounts` is signed: a liability is negative.
  Totals shown to a person are positive figures: `spending` and `income` from
  `GET /entries/summary`, `PeriodTotal.spending`, and `CurrencyTotal.liabilities`.
  `net` is what came in less what went out.
- **Fractions are 0 to 1**, not percentages: `Change.percent`, `ActivityRow.share`
  and `.bar`, `ActivitySlice.fraction`, the `bar` prop of `DRow`, the segments of
  `DDonut` (which should sum to 1). `Change.percent` is `null` when there is no
  earlier figure to compare with. Only `formatPercent` and `formatShare`
  multiply by 100.
- **A minus is U+2212**, the true minus sign, not a hyphen. A signed amount
  carries a plus on a gain and no sign on zero.
- **Calendar dates are read as UTC.** A date such as `2026-07-24` names a day,
  not an instant, so it is parsed and formatted in UTC and the day never shifts
  with the viewer's time zone. Months travel as `YYYY-MM`, days as `YYYY-MM-DD`.
- **Month and quarter arithmetic may overflow.** `monthSpan(year, 13)` and
  `quarterSpan(year, 0)` are valid: the excess carries into the year, which is
  how the neighbouring periods are found.

## Consequences

- A new figure that is a ratio is a fraction; a new figure that is money is an
  integer. A type that mixes them needs a name that says which is which.
- Formatting a date with the local time zone is a bug even where it appears to
  work.

## Where

- `web/layers/shared/types/money.ts`, `web/layers/shared/utils/money.ts`,
  `web/layers/shared/utils/date.ts`, `web/layers/shared/utils/delta.ts`
- `web/layers/transactions/types/transactions.ts`,
  `web/layers/activity/types/activity.ts`
- `web/layers/portfolio/server/utils/buildPortfolio.ts` (`ApiAccount`)
- `web/layers/activity/server/utils/activityPeriod.ts` (`monthSpan`, `quarterSpan`)
- `web/layers/ui/components/DRow.vue`, `web/layers/ui/components/DDonut.vue`
