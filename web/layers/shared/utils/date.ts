/** Formats a calendar date (`2026-07-24`) as `Jul 24, 2026`. Read as UTC so the day never shifts with the viewer's time zone. */
export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(isoDate))
}

/** Formats a calendar date (`2026-07-24`) as `Fri, Jul 24`. */
export function formatDay(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" })
    .format(new Date(isoDate))
}

/** Formats a month (`2026-07`) as `July 2026`. */
export function formatMonth(isoMonth: string): string {
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${isoMonth}-01`))
}
