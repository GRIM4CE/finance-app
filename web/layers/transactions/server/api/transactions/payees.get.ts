import type { PayeeSummary } from "../../../types/transactions"

type ApiPayee = { id: number; name: string; entries_count: number }

export default defineEventHandler(async () => {
  const payees = await rails<ApiPayee[]>("/payees")
  return payees
    .map(({ id, name, entries_count }): PayeeSummary => ({ id, name, count: entries_count }))
    .sort((a, b) => a.name.localeCompare(b.name))
})
