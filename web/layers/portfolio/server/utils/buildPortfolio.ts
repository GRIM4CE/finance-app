import type { Change, CurrencyAmount, CurrencyTotal, Portfolio, PortfolioAccount, PortfolioGroup } from "../../types/portfolio"

/** One account as `GET /accounts` returns it. Balances are signed: a liability is negative. */
export type ApiAccount = {
  id: number
  name: string
  kind: string
  subtype: string | null
  institution: string | null
  currency: string
  liability: boolean
  current_balance: number
  balance_recorded_on: string | null
  balance_one_month_ago: number
  balance_one_year_ago: number
  owners: { id: number; name: string }[]
}

const STALE_AFTER_DAYS = 30
const DAY_MS = 24 * 60 * 60 * 1000

const KIND_LABELS: Record<string, string> = {
  checking: "Checking",
  savings: "Savings",
  credit_card: "Credit card",
  brokerage: "Brokerage",
  retirement: "Retirement",
  hsa: "HSA",
  mortgage: "Mortgage",
  property: "Property",
}

const SUBTYPE_LABELS: Record<string, string> = {
  "401k": "401(k)",
  roth_ira: "Roth IRA",
  traditional_ira: "Traditional IRA",
  high_yield: "High-yield savings",
}

const JOINT = { key: "joint", label: "Joint", order: Number.MAX_SAFE_INTEGER - 1 }
const UNASSIGNED = { key: "unassigned", label: "Unassigned", order: Number.MAX_SAFE_INTEGER }

function change(now: number, before: number): Change {
  const amount = now - before
  return { amount, percent: before === 0 ? null : amount / Math.abs(before) }
}

function meta(account: ApiAccount): string {
  const label = (account.subtype && SUBTYPE_LABELS[account.subtype]) || KIND_LABELS[account.kind] || account.kind
  return [label, account.institution].filter(Boolean).join(" · ")
}

function isStale(recordedOn: string | null, today: Date): boolean {
  if (!recordedOn) return true
  return (today.getTime() - Date.parse(recordedOn)) / DAY_MS > STALE_AFTER_DAYS
}

/** Currencies with the most accounts first, so the main currency leads every list. */
function currencyOrder(accounts: ApiAccount[]): string[] {
  const counts = new Map<string, number>()
  for (const account of accounts) counts.set(account.currency, (counts.get(account.currency) ?? 0) + 1)
  return [...counts.keys()].sort((a, b) => counts.get(b)! - counts.get(a)! || a.localeCompare(b))
}

function totalFor(currency: string, accounts: ApiAccount[]): CurrencyTotal {
  const sum = (pick: (account: ApiAccount) => number) => accounts.reduce((total, account) => total + pick(account), 0)
  const net = sum((a) => a.current_balance)
  const liabilities = -sum((a) => (a.liability ? a.current_balance : 0))

  return {
    currency,
    net,
    assets: net + liabilities,
    liabilities,
    month: change(net, sum((a) => a.balance_one_month_ago)),
    year: change(net, sum((a) => a.balance_one_year_ago)),
  }
}

function groupOf(account: ApiAccount) {
  if (account.owners.length > 1) return JOINT
  const owner = account.owners[0]
  return owner ? { key: `owner-${owner.id}`, label: owner.name, order: owner.id } : UNASSIGNED
}

function toAccount(account: ApiAccount, today: Date): PortfolioAccount {
  return {
    id: account.id,
    name: account.name,
    meta: meta(account),
    currency: account.currency,
    balance: account.current_balance,
    liability: account.liability,
    recordedOn: account.balance_recorded_on,
    stale: isStale(account.balance_recorded_on, today),
    month: change(account.current_balance, account.balance_one_month_ago),
    year: change(account.current_balance, account.balance_one_year_ago),
  }
}

/** Arranges the accounts for the Portfolio page: totals per currency, then one group per owner with joint accounts last. */
export function buildPortfolio(accounts: ApiAccount[], today: Date): Portfolio {
  const currencies = currencyOrder(accounts)
  const inCurrency = (list: ApiAccount[], currency: string) => list.filter((account) => account.currency === currency)

  const buckets = new Map<string, { label: string; order: number; accounts: ApiAccount[] }>()
  for (const account of accounts) {
    const { key, label, order } = groupOf(account)
    const bucket = buckets.get(key) ?? { label, order, accounts: [] }
    bucket.accounts.push(account)
    buckets.set(key, bucket)
  }

  const groups: PortfolioGroup[] = [...buckets.entries()]
    .sort(([, a], [, b]) => a.order - b.order)
    .map(([key, bucket]) => ({
      key,
      label: bucket.label,
      totals: currencies
        .map((currency): [string, ApiAccount[]] => [currency, inCurrency(bucket.accounts, currency)])
        .filter(([, list]) => list.length > 0)
        .map(([currency, list]): CurrencyAmount => ({
          currency,
          amount: list.reduce((total, account) => total + account.current_balance, 0),
        })),
      accounts: bucket.accounts.map((account) => toAccount(account, today)),
    }))

  return {
    totals: currencies.map((currency) => totalFor(currency, inCurrency(accounts, currency))),
    staleCount: accounts.filter((account) => isStale(account.balance_recorded_on, today)).length,
    groups,
  }
}
