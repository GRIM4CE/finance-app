import type { Activity } from "../types/activity"

/** Refetches whenever the side or period in `query` changes. */
export function useActivity(query: MaybeRefOrGetter<Record<string, string | undefined>>) {
  return useFetch<Activity>("/api/activity", { query })
}
