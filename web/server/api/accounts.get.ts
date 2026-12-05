export default defineEventHandler(() => {
  const config = useRuntimeConfig()

  if (!config.apiBase) {
    throw createError({ statusCode: 500, statusMessage: "apiBase is not configured" })
  }

  return $fetch(`${config.apiBase}/accounts`)
})