import type { Payee } from "../../types/transactions"

export default defineEventHandler(async (event) => {
  const { q } = getQuery(event)
  const term = typeof q === "string" ? q.trim() : ""
  if (!term) return []

  const payees = await rails<Payee[]>("/payees", { query: { q: term } })
  return payees.map(({ id, name }): Payee => ({ id, name })).sort((a, b) => a.name.localeCompare(b.name))
})
