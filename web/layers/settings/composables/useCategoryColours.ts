import type { CategoryColours } from "../types/settings"

export function useCategoryColours() {
  return useFetch<CategoryColours>("/api/settings/categories")
}
