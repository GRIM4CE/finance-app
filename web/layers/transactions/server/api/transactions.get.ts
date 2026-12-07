import { buildTransactions, type ApiAccountName, type ApiEntry, type ApiNamed, type ApiTotals } from "../utils/buildTransactions"

const MONTH = /^\d{4}-\d{2}$/
const UNCATEGORIZED = "none"

const one = (value: unknown) => (typeof value === "string" && value ? value : undefined)

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const requested = one(query.month)
  const category = one(query.category)

  // The page opens on the latest month with entries when none, or a malformed one, is asked for.
  const [months, accounts] = await Promise.all([
    rails<string[]>("/entries/months"),
    rails<ApiAccountName[]>("/accounts"),
  ])
  const month =
    requested && MONTH.test(requested) ? requested : (months.at(-1) ?? new Date().toISOString().slice(0, 7))

  const filters = {
    account_id: one(query.account),
    category_id: category === UNCATEGORIZED ? undefined : category,
    uncategorized: category === UNCATEGORIZED ? "true" : undefined,
  }

  // Rails totals one currency at a time, so the month is asked for once per currency in use.
  const [year, monthNumber] = month.split("-").map(Number) as [number, number]
  const range = { from: `${month}-01`, to: `${month}-${new Date(Date.UTC(year, monthNumber, 0)).getUTCDate()}` }
  const currencies = [...new Set(accounts.map((account) => account.currency))].sort()

  const [entries, categories, totals] = await Promise.all([
    rails<ApiEntry[]>("/entries", { query: { month, ...filters } }),
    rails<ApiNamed[]>("/categories"),
    Promise.all(
      currencies.map((currency) =>
        rails<ApiTotals>("/entries/summary", { query: { ...range, currency, ...filters } }),
      ),
    ),
  ])

  return buildTransactions({ months, entries, accounts, categories, totals }, month)
})
