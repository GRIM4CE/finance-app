export const SERIES_COUNT = 21

const SLOT = /^series-(\d+)$/

export function automaticSeries(categoryId: number): number {
  return ((categoryId - 1) % SERIES_COUNT) + 1
}

export function storedSeries(slot: string | null | undefined): number | null {
  const number = Number(SLOT.exec(slot ?? "")?.[1])
  return Number.isInteger(number) && number >= 1 && number <= SERIES_COUNT ? number : null
}

export function categorySeries(categoryId: number, slot: string | null | undefined): number {
  return storedSeries(slot) ?? automaticSeries(categoryId)
}
