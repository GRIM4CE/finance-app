export type Change = { amount: number; percent: number | null }

export type CurrencyTotal = {
  currency: string
  net: number
  assets: number
  liabilities: number
  month: Change
  year: Change
}
