import { buildOverview, type ApiOverviewAccount } from "../utils/buildOverview"

export default defineEventHandler(async () => {
  const { apiBase } = useRuntimeConfig()

  if (!apiBase) {
    throw createError({ statusCode: 500, statusMessage: "apiBase is not configured" })
  }

  const accounts = await $fetch<ApiOverviewAccount[]>(`${apiBase}/accounts`)

  return buildOverview(accounts, new Date())
})
