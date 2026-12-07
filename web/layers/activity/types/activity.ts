import type { Change } from "~~/layers/shared/types/money"

export type Side = "spending" | "income"

export type PeriodKind = "month" | "quarter" | "year" | "ytd" | "all"

export type Series = number | "none" | "other"

export type ActivityRow = {
  key: string
  name: string
  total: number
  share: number
  bar: number
  change: Change | null
  series?: Series
}

export type ActivitySlice = {
  key: string
  name: string
  total: number
  fraction: number
  series: Series
}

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
  chart: ActivitySlice[]
  categories: ActivityRow[]
  accounts: ActivityRow[]
}
