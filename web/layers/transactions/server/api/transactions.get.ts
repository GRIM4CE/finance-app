import { buildTransactions, type ApiEntry, type ApiNamed } from "../utils/buildTransactions"

const MONTH = /^\d{4}-\d{2}$/
const UNCATEGORIZED = "none"

const one = (value: unknown) => (typeof value === "string" && value ? value : undefined)

export default defineEventHandler(async (event) => {
  const { apiBase } = useRuntimeConfig()

  if (!apiBase) {
    throw createError({ statusCode: 500, statusMessage: "apiBase is not configured" })
  }

  const query = getQuery(event)
  const requested = one(query.month)
  const category = one(query.category)

  // The page opens on the latest month with entries when none, or a malformed one, is asked for.
  const months = await $fetch<string[]>(`${apiBase}/entries/months`)
  const month =
    requested && MONTH.test(requested) ? requested : (months.at(-1) ?? new Date().toISOString().slice(0, 7))

  const [entries, accounts, categories] = await Promise.all([
    $fetch<ApiEntry[]>(`${apiBase}/entries`, {
      query: {
        month,
        account_id: one(query.account),
        category_id: category === UNCATEGORIZED ? undefined : category,
        uncategorized: category === UNCATEGORIZED ? "true" : undefined,
      },
    }),
    $fetch<ApiNamed[]>(`${apiBase}/accounts`),
    $fetch<ApiNamed[]>(`${apiBase}/categories`),
  ])

  return buildTransactions({ months, entries, accounts, categories }, month)
})
