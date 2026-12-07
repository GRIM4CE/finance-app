import type { CategoryColours } from "../../../types/settings"
import { toCategoryColour, type ApiCategory } from "../../utils/categoryColours"

export default defineEventHandler(async () => {
  const categories = await rails<ApiCategory[]>("/categories")

  return {
    slots: Array.from({ length: SERIES_COUNT }, (_, index) => `series-${index + 1}`),
    categories: categories.map(toCategoryColour).sort((a, b) => a.name.localeCompare(b.name)),
  } satisfies CategoryColours
})
