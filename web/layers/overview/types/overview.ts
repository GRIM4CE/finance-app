/** How many account balances are out of date, and the one that has waited longest. */
export type BalanceFreshness = {
  total: number
  stale: number
  oldest: { name: string; recordedOn: string | null } | null
}

export type Overview = {
  balances: BalanceFreshness
}
