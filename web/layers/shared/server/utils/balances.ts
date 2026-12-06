const STALE_AFTER_DAYS = 30
const DAY_MS = 24 * 60 * 60 * 1000

/** A balance needs an update when it is more than 30 days old, or was never recorded. */
export function isStaleBalance(recordedOn: string | null, today: Date): boolean {
  if (!recordedOn) return true
  return (today.getTime() - Date.parse(recordedOn)) / DAY_MS > STALE_AFTER_DAYS
}
