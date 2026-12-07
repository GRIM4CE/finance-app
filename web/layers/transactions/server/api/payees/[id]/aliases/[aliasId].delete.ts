export default defineEventHandler(async (event) => {
  const id = routeId(getRouterParam(event, "id"))
  const aliasId = routeId(getRouterParam(event, "aliasId"))

  await passClientErrors(rails<null>(`/payees/${id}/aliases/${aliasId}`, { method: "DELETE" }))
  setResponseStatus(event, 204)
  return null
})
