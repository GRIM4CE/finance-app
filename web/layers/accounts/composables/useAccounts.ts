import type { Account } from "../types/account"

export function useAccounts() {
  return useFetch<Account[]>("/api/accounts")
}
