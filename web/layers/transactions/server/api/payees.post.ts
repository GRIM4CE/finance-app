import type { Payee } from "../../types/transactions"

export default defineEventHandler(async (event) => {
  const body = await readBody<{ name?: unknown } | null>(event)
  const name = typeof body?.name === "string" ? body.name : ""

  const payee = await passClientErrors(rails<Payee>("/payees", { method: "POST", body: { payee: { name } } }))
  setResponseStatus(event, 201)
  return { id: payee.id, name: payee.name } satisfies Payee
})
