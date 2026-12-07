import type { PayeeDetail, PayeeSummary } from "../types/transactions"

export function usePayees() {
  return useFetch<PayeeSummary[]>("/api/transactions/payees")
}

export function usePayee(id: MaybeRefOrGetter<string>) {
  return useFetch<PayeeDetail>(() => `/api/payees/${toValue(id)}`)
}
