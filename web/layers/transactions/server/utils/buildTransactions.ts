import type { FilterOption, PeriodTotal, Transaction, TransactionDay, Transactions } from "../../types/transactions"

/** One entry as `GET /entries` returns it. `category` and `payee` are absent when the entry has none. */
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

export type TransactionSources = {
  /** Every month that has entries, oldest first, as `YYYY-MM`. */
  months: string[]
  /** The chosen month's entries, already filtered and sorted newest first by the API. */
  entries: ApiEntry[]
  accounts: ApiNamed[]
  categories: ApiNamed[]
}

const options = (records: ApiNamed[]): FilterOption[] =>
  records
    .map((record) => ({ value: String(record.id), label: record.name }))
    .sort((a, b) => a.label.localeCompare(b.label))

/**
 * Income and spending follow the entry's category, so a refund lowers spending instead of
 * counting as income. Uncategorized entries go by their sign, and transfers are left out.
 */
function totalsFor(entries: ApiEntry[]): PeriodTotal[] {
  const totals = new Map<string, PeriodTotal>()

  for (const entry of entries) {
    const kind = entry.category?.kind
    if (kind === "transfer") continue

    const { currency } = entry.account
    const total = totals.get(currency) ?? { currency, income: 0, spending: 0, net: 0 }
    const isIncome = kind ? kind === "income" : entry.amount_cents > 0

    if (isIncome) total.income += entry.amount_cents
    else total.spending -= entry.amount_cents
    total.net += entry.amount_cents
    totals.set(currency, total)
  }

  return [...totals.values()]
}

/** Arranges one month of entries for the Transactions page: grouped by day, with the month's totals. */
export function buildTransactions(sources: TransactionSources, month: string): Transactions {
  const days: TransactionDay[] = []

  for (const entry of sources.entries) {
    const transaction: Transaction = {
      id: entry.id,
      title: entry.payee?.name ?? entry.description ?? "No description",
      meta: `${entry.category?.name ?? "Uncategorized"} · ${entry.account.name}`,
      amount: entry.amount_cents,
      currency: entry.account.currency,
    }

    const day = days.at(-1)
    if (day?.date === entry.occurred_on) day.transactions.push(transaction)
    else days.push({ date: entry.occurred_on, transactions: [transaction] })
  }

  return {
    month,
    previousMonth: sources.months.filter((other) => other < month).at(-1) ?? null,
    nextMonth: sources.months.find((other) => other > month) ?? null,
    totals: totalsFor(sources.entries),
    days,
    accounts: options(sources.accounts),
    categories: options(sources.categories),
  }
}
