import type { CategoryColour, CategoryKind } from "../../types/settings"

export type ApiCategory = { id: number; name: string; kind: CategoryKind; color_slot: string | null }

export function toCategoryColour(category: ApiCategory): CategoryColour {
  return {
    id: category.id,
    name: category.name,
    kind: category.kind,
    colorSlot: category.color_slot,
    automaticSlot: `series-${automaticSeries(category.id)}`,
  }
}
