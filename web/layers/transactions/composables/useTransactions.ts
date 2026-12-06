import type { Transactions } from "../types/transactions"

/** Refetches whenever the month or a filter in `query` changes. */
export function useTransactions(query: MaybeRefOrGetter<Record<string, string | undefined>>) {
  return useFetch<Transactions>("/api/transactions", { query })
}
