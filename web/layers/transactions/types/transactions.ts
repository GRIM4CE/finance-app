export type PeriodTotal = { currency: string; income: number; spending: number; net: number }

export type Transaction = { id: number; title: string; meta: string; amount: number; currency: string }

export type TransactionDay = { date: string; transactions: Transaction[] }

export type FilterOption = { value: string; label: string }

export type Transactions = {
  month: string
  previousMonth: string | null
  nextMonth: string | null
  totals: PeriodTotal[]
  days: TransactionDay[]
  accounts: FilterOption[]
  categories: FilterOption[]
}
