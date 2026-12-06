import { buildPortfolio, type ApiAccount } from "../utils/buildPortfolio"

export default defineEventHandler(async () => {
  const config = useRuntimeConfig()

  if (!config.apiBase) {
    throw createError({ statusCode: 500, statusMessage: "apiBase is not configured" })
  }

  const accounts = await $fetch<ApiAccount[]>(`${config.apiBase}/accounts`)

  return buildPortfolio(accounts, new Date())
})
