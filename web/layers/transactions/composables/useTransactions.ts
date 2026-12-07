import type { Transactions } from "../types/transactions"

export function useTransactions(query: MaybeRefOrGetter<Record<string, string | undefined>>) {
  return useFetch<Transactions>("/api/transactions", { query })
}
