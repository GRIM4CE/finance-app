/** Formats a calendar date (`2026-07-24`) as `Jul 24, 2026`. Read as UTC so the day never shifts with the viewer's time zone. */
export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(isoDate))
}
