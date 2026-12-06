/** Amounts are integer minor units. Spending is reported as a positive figure. */
export type PeriodTotal = { currency: string; income: number; spending: number; net: number }

export type Transaction = { id: number; title: string; meta: string; amount: number; currency: string }

export type TransactionDay = { date: string; transactions: Transaction[] }

export type FilterOption = { value: string; label: string }

/** One month of transactions. Months are `YYYY-MM`; the neighbours are the nearest months that have any. */
export type Transactions = {
  month: string
  previousMonth: string | null
  nextMonth: string | null
  totals: PeriodTotal[]
  days: TransactionDay[]
  accounts: FilterOption[]
  categories: FilterOption[]
}
