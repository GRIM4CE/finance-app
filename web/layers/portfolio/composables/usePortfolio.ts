import type { Portfolio } from "../types/portfolio"

export function usePortfolio() {
  return useFetch<Portfolio>("/api/portfolio")
}
