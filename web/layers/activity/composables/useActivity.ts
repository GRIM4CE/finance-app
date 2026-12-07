import type { Activity } from "../types/activity"

export function useActivity(query: MaybeRefOrGetter<Record<string, string | undefined>>) {
  return useFetch<Activity>("/api/activity", { query })
}
