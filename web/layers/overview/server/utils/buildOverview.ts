import { isStaleBalance } from "~~/layers/shared/server/utils/balances"
import type { BalanceFreshness, Overview } from "../../types/overview"

export type ApiOverviewAccount = { name: string; balance_recorded_on: string | null }

function freshness(accounts: ApiOverviewAccount[], today: Date): BalanceFreshness {
  const stale = accounts.filter((account) => isStaleBalance(account.balance_recorded_on, today))
  // A balance that was never recorded has waited longest of all.
  const [oldest] = [...stale].sort((a, b) => (a.balance_recorded_on ?? "").localeCompare(b.balance_recorded_on ?? ""))

  return {
    total: accounts.length,
    stale: stale.length,
    oldest: oldest ? { name: oldest.name, recordedOn: oldest.balance_recorded_on } : null,
  }
}

/** Arranges the accounts for the Overview page. */
export function buildOverview(accounts: ApiOverviewAccount[], today: Date): Overview {
  return { balances: freshness(accounts, today) }
}
