import { toCategoryColour, type ApiCategory } from "../../../utils/categoryColours"

export default defineEventHandler(async (event) => {
  const id = routeId(getRouterParam(event, "id"))
  const body = await readBody<{ colorSlot?: unknown } | null>(event)
  const slot = body?.colorSlot

  if (slot !== null && typeof slot !== "string") {
    throw createError({ statusCode: 400, statusMessage: "colorSlot must be a string or null" })
  }

  const category = await passClientErrors(
    rails<ApiCategory>(`/categories/${id}`, { method: "PATCH", body: { category: { color_slot: slot } } }),
  )
  return toCategoryColour(category)
})
