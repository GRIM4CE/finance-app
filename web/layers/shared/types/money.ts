/** Amounts are integer minor units. `percent` is a fraction, or null when there is no earlier balance to compare with. */
export type Change = { amount: number; percent: number | null }

/** Net worth in one currency. `liabilities` is a positive figure. */
export type CurrencyTotal = {
  currency: string
  net: number
  assets: number
  liabilities: number
  month: Change
  year: Change
}
