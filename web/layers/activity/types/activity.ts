import type { Change } from "~~/layers/shared/types/money"

/** Which side of the ledger a page is about: money out or money in. */
export type Side = "spending" | "income"

export type PeriodKind = "month" | "quarter" | "year" | "ytd" | "all"

/**
 * The theme colour a part is drawn in. A category's number comes from its id, so it never
 * changes; "none" is for entries with no category and "other" for the parts folded together.
 */
export type Series = number | "none" | "other"

/** One category or account. `share` is its part of the total and `bar` its size against the largest row, both 0 to 1. */
export type ActivityRow = {
  key: string
  name: string
  total: number
  share: number
  bar: number
  change: Change | null
  /** Set for categories only. */
  series?: Series
}

/** One slice of the category chart. `series` picks its colour; `fraction` is its part of the ring, 0 to 1. */
export type ActivitySlice = {
  key: string
  name: string
  total: number
  fraction: number
  series: Series
}

/**
 * One side of the ledger for one period. Amounts are integer minor units. `total`, `count` and
 * the breakdowns belong to `side`; `counterpart` is the other side's total. `previous` and `next`
 * are the keys of the neighbouring periods, null where there is nothing to step to. `comparison`
 * is the same total for the period before, absent for "all time".
 */
export type Activity = {
  side: Side
  kind: PeriodKind
  label: string
  previous: string | null
  next: string | null
  currency: string
  total: number
  counterpart: number
  count: number
  comparison: { label: string; change: Change } | null
  /** The largest categories, with the rest folded into "Other". */
  chart: ActivitySlice[]
  categories: ActivityRow[]
  accounts: ActivityRow[]
}
