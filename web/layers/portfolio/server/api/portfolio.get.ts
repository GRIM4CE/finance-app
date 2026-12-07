import { buildPortfolio, type ApiAccount } from "../utils/buildPortfolio"

export default defineEventHandler(async () => {
  const accounts = await rails<ApiAccount[]>("/accounts")

  return buildPortfolio(accounts, new Date())
})
