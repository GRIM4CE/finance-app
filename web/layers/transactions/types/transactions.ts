export type PeriodTotal = { currency: string; income: number; spending: number; net: number }

export type Payee = { id: number; name: string }

export type Transaction = {
  id: number
  title: string
  meta: string
  amount: number
  currency: string
  description: string | null
  payee: Payee | null
  categoryId: string | null
}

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

export type TransactionEdit = { payeeId?: number | null; categoryId?: number | null }

export type PayeeAlias = { id: number; pattern: string }

export type PayeeSummary = Payee & { count: number }

export type PayeeDescription = { description: string; count: number }

export type PayeeDetail = Payee & { descriptions: PayeeDescription[]; aliases: PayeeAlias[] }
