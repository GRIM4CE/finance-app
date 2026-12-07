type Query = Record<string, string | number | boolean | undefined>

type Method = "GET" | "POST" | "PATCH" | "PUT" | "DELETE"

export function rails<T>(
  path: string,
  options: { query?: Query; method?: Method; body?: Record<string, unknown> } = {},
): Promise<T> {
  const { apiBase } = useRuntimeConfig()

  if (!apiBase) {
    throw createError({ statusCode: 500, statusMessage: "apiBase is not configured" })
  }

  return $fetch<T>(`${apiBase}${path}`, { query: options.query, method: options.method, body: options.body })
}
