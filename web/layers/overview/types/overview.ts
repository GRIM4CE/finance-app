export type BalanceFreshness = {
  total: number
  stale: number
  oldest: { name: string; recordedOn: string | null } | null
}

export type Overview = {
  balances: BalanceFreshness
}
