import type { FilterOption, PeriodTotal, Transaction, TransactionDay, Transactions } from "../../types/transactions"

export type ApiEntry = {
  id: number
  amount_cents: number
  occurred_on: string
  description: string | null
  account: { id: number; name: string; currency: string }
  category?: { id: number; name: string; kind: "spending" | "income" | "transfer" }
  payee?: { id: number; name: string }
}

export type ApiNamed = { id: number; name: string }

export type ApiAccountName = ApiNamed & { currency: string }

export type ApiTotals = { currency: string; income: number; spending: number }

export type TransactionSources = {
  months: string[]
  entries: ApiEntry[]
  accounts: ApiNamed[]
  categories: ApiNamed[]
  totals: ApiTotals[]
}

const options = (records: ApiNamed[]): FilterOption[] =>
  records
    .map((record) => ({ value: String(record.id), label: record.name }))
    .sort((a, b) => a.label.localeCompare(b.label))

function totalsFor(totals: ApiTotals[]): PeriodTotal[] {
  return totals
    .filter((total) => total.income !== 0 || total.spending !== 0)
    .map(({ currency, income, spending }) => ({ currency, income, spending, net: income - spending }))
}

export function toTransaction(entry: ApiEntry): Transaction {
  return {
    id: entry.id,
    title: entry.payee?.name ?? entry.description ?? "No description",
    meta: `${entry.category?.name ?? "Uncategorized"} · ${entry.account.name}`,
    amount: entry.amount_cents,
    currency: entry.account.currency,
    description: entry.description,
    payee: entry.payee ? { id: entry.payee.id, name: entry.payee.name } : null,
    categoryId: entry.category ? String(entry.category.id) : null,
  }
}

export function buildTransactions(sources: TransactionSources, month: string): Transactions {
  const days: TransactionDay[] = []

  for (const entry of sources.entries) {
    const transaction = toTransaction(entry)

    const day = days.at(-1)
    if (day?.date === entry.occurred_on) day.transactions.push(transaction)
    else days.push({ date: entry.occurred_on, transactions: [transaction] })
  }

  return {
    month,
    previousMonth: sources.months.filter((other) => other < month).at(-1) ?? null,
    nextMonth: sources.months.find((other) => other > month) ?? null,
    totals: totalsFor(sources.totals),
    days,
    accounts: options(sources.accounts),
    categories: options(sources.categories),
  }
}
