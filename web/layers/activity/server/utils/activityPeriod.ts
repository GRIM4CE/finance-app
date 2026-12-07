import type { PeriodKind } from "../../types/activity"

export const PERIOD_KINDS: PeriodKind[] = ["month", "quarter", "year", "ytd", "all"]

/** A run of days, both ends included, as ISO dates. `key` names it in the URL. */
export type Span = { key: string; label: string; from: string; to: string }

export type ResolvedPeriod = {
  kind: PeriodKind
  current: Span
  /** The period to compare with: the one before, or the same days a year earlier for year to date. */
  comparison: Span | null
  previous: string | null
  next: string | null
}

const pad = (value: number) => String(value).padStart(2, "0")
const iso = (year: number, month: number, day: number) => `${year}-${pad(month)}-${pad(day)}`
const lastDay = (year: number, month: number) => new Date(Date.UTC(year, month, 0)).getUTCDate()
const monthName = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" })

/** `month` may run past 1 to 12; it carries into the year. */
function monthSpan(year: number, month: number): Span {
  const index = year * 12 + (month - 1)
  const y = Math.floor(index / 12)
  const m = (index % 12) + 1
  return {
    key: `${y}-${pad(m)}`,
    label: monthName.format(new Date(Date.UTC(y, m - 1, 1))),
    from: iso(y, m, 1),
    to: iso(y, m, lastDay(y, m)),
  }
}

/** `quarter` may run past 1 to 4; it carries into the year. */
function quarterSpan(year: number, quarter: number): Span {
  const index = year * 4 + (quarter - 1)
  const y = Math.floor(index / 4)
  const q = (index % 4) + 1
  const end = q * 3
  return { key: `${y}-Q${q}`, label: `Q${q} ${y}`, from: iso(y, end - 2, 1), to: iso(y, end, lastDay(y, end)) }
}

function yearSpan(year: number): Span {
  return { key: String(year), label: String(year), from: iso(year, 1, 1), to: iso(year, 12, 31) }
}

/**
 * Turns the period chosen on the page into dates. `first` and `last` are the earliest and latest
 * months that have entries (`YYYY-MM`): a period with no key opens on the latest, and the arrows
 * stop at both ends.
 */
export function resolvePeriod(
  kind: PeriodKind,
  key: string | undefined,
  bounds: { first?: string; last?: string },
  today: Date,
): ResolvedPeriod {
  const todayIso = today.toISOString().slice(0, 10)
  const thisYear = today.getUTCFullYear()
  const [anchorYear, anchorMonth] = (bounds.last ?? todayIso.slice(0, 7)).split("-").map(Number) as [number, number]

  if (kind === "all") {
    const current = { key: "", label: "All time", from: `${bounds.first ?? todayIso.slice(0, 7)}-01`, to: todayIso }
    return { kind, current, comparison: null, previous: null, next: null }
  }

  if (kind === "ytd") {
    const lastYear = new Date(Date.UTC(thisYear - 1, today.getUTCMonth(), today.getUTCDate()))
    return {
      kind,
      current: { key: "", label: `${thisYear} to date`, from: iso(thisYear, 1, 1), to: todayIso },
      comparison: {
        key: "",
        label: `${thisYear - 1} to date`,
        from: iso(thisYear - 1, 1, 1),
        to: lastYear.toISOString().slice(0, 10),
      },
      previous: null,
      next: null,
    }
  }

  let step: (offset: number) => Span
  if (kind === "month") {
    const match = key?.match(/^(\d{4})-(\d{2})$/)
    const [year, month] = match ? [Number(match[1]), Number(match[2])] : [anchorYear, anchorMonth]
    step = (offset) => monthSpan(year, month + offset)
  } else if (kind === "quarter") {
    const match = key?.match(/^(\d{4})-Q([1-4])$/)
    const [year, quarter] = match ? [Number(match[1]), Number(match[2])] : [anchorYear, Math.ceil(anchorMonth / 3)]
    step = (offset) => quarterSpan(year, quarter + offset)
  } else {
    const year = key && /^\d{4}$/.test(key) ? Number(key) : anchorYear
    step = (offset) => yearSpan(year + offset)
  }

  const hasEntries = (span: Span) =>
    Boolean(bounds.first && bounds.last) && span.to >= `${bounds.first}-01` && span.from <= `${bounds.last}-31`
  const before = step(-1)
  const after = step(1)

  return {
    kind,
    current: step(0),
    comparison: before,
    previous: hasEntries(before) ? before.key : null,
    next: hasEntries(after) ? after.key : null,
  }
}
