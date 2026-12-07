import type { Change } from "~~/layers/shared/types/money"
import type { Activity, ActivityRow, ActivitySlice, Series, Side } from "../../types/activity"
import type { ResolvedPeriod } from "./activityPeriod"

type ApiBreakdown = { id: number | null; name: string | null; total: number }

/**
 * `GET /entries/summary` for one date range, currency and kind. `spending` and `income` are both
 * positive totals; `count` and the breakdowns describe the kind that was asked for.
 */
export type ApiSummary = {
  currency: string
  spending: number
  income: number
  count: number
  by_category: ApiBreakdown[]
  by_account: ApiBreakdown[]
}

function changeFrom(now: number, before: number): Change {
  const amount = now - before
  return { amount, percent: before === 0 ? null : amount / Math.abs(before) }
}

/** How many `--series-N` colours the theme defines, in `layers/ui/assets/styles/tokens/_roles.scss`. */
const SERIES_COUNT = 21

/** A category's colour follows its id, never its size, so it is the same in every period and on both pages. */
function seriesFor(id: number | null): Series {
  return id === null ? "none" : ((id - 1) % SERIES_COUNT) + 1
}

/** Largest first. A row that was absent in the earlier period has no change to show. */
function rows(
  now: ApiBreakdown[],
  before: ApiBreakdown[] | undefined,
  total: number,
  unnamed: string,
  coloured = false,
): ActivityRow[] {
  const earlier = new Map(before?.map((row) => [row.id, row.total]))
  const largest = Math.max(0, ...now.map((row) => row.total))

  return now
    .map((row) => {
      const previous = earlier.get(row.id)
      return {
        key: String(row.id ?? "none"),
        name: row.name ?? unnamed,
        total: row.total,
        // A row that nets out against the total, such as a refund, has no share and draws no bar.
        share: total > 0 && row.total > 0 ? row.total / total : 0,
        bar: largest > 0 && row.total > 0 ? row.total / largest : 0,
        change: previous === undefined ? null : changeFrom(row.total, previous),
        ...(coloured ? { series: seriesFor(row.id) } : {}),
      }
    })
    .sort((a, b) => b.total - a.total)
}

const NAMED_SLICES = 5

/** The five largest categories and one slice for the rest. A row at or below zero has no slice, so fractions are of what is drawn. */
function slices(categories: ActivityRow[]): ActivitySlice[] {
  const drawn = categories.filter((row) => row.total > 0)
  const whole = drawn.reduce((sum, row) => sum + row.total, 0)
  const named = drawn.slice(0, NAMED_SLICES).map((row) => ({
    key: row.key,
    name: row.name,
    total: row.total,
    fraction: row.total / whole,
    series: row.series ?? "other",
  }))
  const rest = drawn.slice(NAMED_SLICES).reduce((sum, row) => sum + row.total, 0)

  return rest > 0
    ? [...named, { key: "other", name: "Everything else", total: rest, fraction: rest / whole, series: "other" }]
    : named
}

/** Arranges one side of a period's summary, and the earlier period's when there is one, for its page. */
export function buildActivity(
  side: Side,
  period: ResolvedPeriod,
  now: ApiSummary,
  before: ApiSummary | null,
): Activity {
  const total = now[side]
  const categories = rows(now.by_category, before?.by_category, total, "Uncategorized", true)

  return {
    side,
    kind: period.kind,
    label: period.current.label,
    previous: period.previous,
    next: period.next,
    currency: now.currency,
    total,
    counterpart: side === "spending" ? now.income : now.spending,
    count: now.count,
    comparison:
      before && period.comparison ? { label: period.comparison.label, change: changeFrom(total, before[side]) } : null,
    chart: slices(categories),
    categories,
    accounts: rows(now.by_account, before?.by_account, total, "Unknown account"),
  }
}
