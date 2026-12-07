import type { Change } from "../types/money"

/**
 * Props for <DDelta>: a rise is green, a fall is coral, and no change is a muted amount with no percentage.
 * Pass `lowerIsBetter` for figures such as spending, where a fall is the good direction.
 */
export function deltaProps(change: Change, currency: string, { lowerIsBetter = false } = {}) {
  const good = lowerIsBetter ? change.amount < 0 : change.amount > 0

  return {
    amount: formatSignedMoney(change.amount, currency),
    percent: change.percent === null || change.amount === 0 ? undefined : formatPercent(change.percent),
    tone: change.amount === 0 ? undefined : good ? ("success" as const) : ("danger" as const),
  }
}
