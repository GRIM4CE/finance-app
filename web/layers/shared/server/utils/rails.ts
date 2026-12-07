type Query = Record<string, string | number | boolean | undefined>

/** Fetches a path from the Rails API. Every server route goes through here, so the base URL is read in one place. */
export function rails<T>(path: string, options: { query?: Query } = {}): Promise<T> {
  const { apiBase } = useRuntimeConfig()

  if (!apiBase) {
    throw createError({ statusCode: 500, statusMessage: "apiBase is not configured" })
  }

  return $fetch<T>(`${apiBase}${path}`, { query: options.query })
}
