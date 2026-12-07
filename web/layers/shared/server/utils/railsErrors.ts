export async function passClientErrors<T>(request: Promise<T>): Promise<T> {
  try {
    return await request
  } catch (error) {
    const { statusCode, statusMessage, data } = error as { statusCode?: number; statusMessage?: string; data?: unknown }
    if (statusCode === 422) throw createError({ statusCode, statusMessage, data })
    if (statusCode && statusCode >= 400 && statusCode < 500) throw createError({ statusCode, statusMessage })
    throw error
  }
}

const ID = /^\d+$/

export function routeId(value: string | undefined): string {
  if (!value || !ID.test(value)) throw createError({ statusCode: 404, statusMessage: "Not Found" })
  return value
}
