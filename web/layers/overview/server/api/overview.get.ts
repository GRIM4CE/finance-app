import { buildOverview, type ApiOverviewAccount } from "../utils/buildOverview"

export default defineEventHandler(async () => {
  const accounts = await rails<ApiOverviewAccount[]>("/accounts")

  return buildOverview(accounts, new Date())
})
