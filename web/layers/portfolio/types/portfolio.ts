/** Amounts are integer minor units. `percent` is a fraction, or null when there is no earlier balance to compare with. */
export type Change = { amount: number; percent: number | null }

export type CurrencyAmount = { currency: string; amount: number }

export type CurrencyTotal = {
  currency: string
  net: number
  assets: number
  liabilities: number
  month: Change
  year: Change
}

export type PortfolioAccount = {
  id: number
  name: string
  meta: string
  currency: string
  balance: number
  liability: boolean
  recordedOn: string | null
  stale: boolean
  month: Change
  year: Change
}

export type PortfolioGroup = {
  key: string
  label: string
  totals: CurrencyAmount[]
  accounts: PortfolioAccount[]
}

export type Portfolio = {
  totals: CurrencyTotal[]
  staleCount: number
  groups: PortfolioGroup[]
}
