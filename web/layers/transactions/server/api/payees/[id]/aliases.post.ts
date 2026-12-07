import type { PayeeAlias } from "../../../../types/transactions"

export default defineEventHandler(async (event) => {
  const id = routeId(getRouterParam(event, "id"))
  const body = await readBody<{ pattern?: unknown } | null>(event)
  const pattern = typeof body?.pattern === "string" ? body.pattern : ""

  const alias = await passClientErrors(
    rails<PayeeAlias>(`/payees/${id}/aliases`, { method: "POST", body: { pattern } }),
  )
  setResponseStatus(event, 201)
  return { id: alias.id, pattern: alias.pattern } satisfies PayeeAlias
})
