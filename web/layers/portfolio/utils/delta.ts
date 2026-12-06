import type { Change } from "../types/portfolio"

/** Props for <DDelta>: a gain is green, a loss is coral, and no change is a muted amount with no percentage. */
export function deltaProps(change: Change, currency: string) {
  return {
    amount: formatSignedMoney(change.amount, currency),
    percent: change.percent === null || change.amount === 0 ? undefined : formatPercent(change.percent),
    tone: change.amount > 0 ? ("success" as const) : change.amount < 0 ? ("danger" as const) : undefined,
  }
}
