import type { PayeeDetail } from "../../../types/transactions"

export default defineEventHandler(async (event) => {
  const id = routeId(getRouterParam(event, "id"))
  const payee = await passClientErrors(rails<PayeeDetail>(`/payees/${id}`))

  return {
    id: payee.id,
    name: payee.name,
    descriptions: payee.descriptions.map(({ description, count }) => ({ description, count })),
    aliases: payee.aliases.map(({ id, pattern }) => ({ id, pattern })),
  } satisfies PayeeDetail
})
