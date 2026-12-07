export type CategoryKind = "spending" | "income" | "transfer"

export type CategoryColour = {
  id: number
  name: string
  kind: CategoryKind
  colorSlot: string | null
  automaticSlot: string
}

export type CategoryColours = { slots: string[]; categories: CategoryColour[] }
