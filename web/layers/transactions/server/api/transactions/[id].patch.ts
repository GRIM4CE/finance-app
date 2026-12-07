import type { TransactionEdit } from "../../../types/transactions"
import { toTransaction, type ApiEntry } from "../../utils/buildTransactions"

const isIdOrNull = (value: unknown) => value === null || (typeof value === "number" && Number.isInteger(value) && value > 0)

export default defineEventHandler(async (event) => {
  const id = routeId(getRouterParam(event, "id"))
  const body = ((await readBody<TransactionEdit | null>(event)) ?? {}) as Record<string, unknown>

  const entry: Record<string, number | null> = {}
  for (const [key, field] of [["payeeId", "payee_id"], ["categoryId", "category_id"]] as const) {
    if (!(key in body)) continue
    const value = body[key]
    if (!isIdOrNull(value)) throw createError({ statusCode: 400, statusMessage: `${key} must be an id or null` })
    entry[field] = value as number | null
  }
  if (Object.keys(entry).length === 0) {
    throw createError({ statusCode: 400, statusMessage: "Nothing to change" })
  }

  const updated = await passClientErrors(rails<ApiEntry>(`/entries/${id}`, { method: "PATCH", body: { entry } }))
  return toTransaction(updated)
})
