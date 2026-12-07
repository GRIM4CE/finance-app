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

export type ApiAccountName = ApiNamed & { currency: string }

/**
 * The totals of `GET /entries/summary` for one currency. Rails decides what counts: transfers
 * are left out, a refund lowers spending, and uncategorized entries go by their sign.
 */
export type ApiTotals = { currency: string; income: number; spending: number }

export type TransactionSources = {
  /** Every month that has entries, oldest first, as `YYYY-MM`. */
  months: string[]
  /** The chosen month's entries, already filtered and sorted newest first by the API. */
  entries: ApiEntry[]
  accounts: ApiNamed[]
  categories: ApiNamed[]
  /** The month's totals under the same filters as `entries`, one per currency. */
  totals: ApiTotals[]
}

const options = (records: ApiNamed[]): FilterOption[] =>
  records
    .map((record) => ({ value: String(record.id), label: record.name }))
    .sort((a, b) => a.label.localeCompare(b.label))

/** A currency with no income or spending in the month has no row. Net is what came in less what went out. */
function totalsFor(totals: ApiTotals[]): PeriodTotal[] {
  return totals
    .filter((total) => total.income !== 0 || total.spending !== 0)
    .map(({ currency, income, spending }) => ({ currency, income, spending, net: income - spending }))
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
    totals: totalsFor(sources.totals),
    days,
    accounts: options(sources.accounts),
    categories: options(sources.categories),
  }
}
