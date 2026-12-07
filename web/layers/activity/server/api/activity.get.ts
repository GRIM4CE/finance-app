import type { PeriodKind, Side } from "../../types/activity"
import { buildActivity, type ApiSummary } from "../utils/buildActivity"
import { PERIOD_KINDS, resolvePeriod, type Span } from "../utils/activityPeriod"

const one = (value: unknown) => (typeof value === "string" && value ? value : undefined)

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const side: Side = query.side === "income" ? "income" : "spending"
  const requested = one(query.period) as PeriodKind | undefined
  const kind = requested && PERIOD_KINDS.includes(requested) ? requested : "year"

  const months = await rails<string[]>("/entries/months")
  const period = resolvePeriod(kind, one(query.at), { first: months[0], last: months.at(-1) }, new Date())

  const summary = (span: Span) =>
    rails<ApiSummary>("/entries/summary", { query: { from: span.from, to: span.to, kind: side } })
  const [now, before] = await Promise.all([
    summary(period.current),
    period.comparison ? summary(period.comparison) : null,
  ])

  return buildActivity(side, period, now, before)
})
