import type { Overview } from "../types/overview"

export function useOverview() {
  return useFetch<Overview>("/api/overview")
}
