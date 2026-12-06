import type { Change, CurrencyTotal } from "~~/layers/shared/types/money"

export type { Change, CurrencyTotal }

export type CurrencyAmount = { currency: string; amount: number }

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
