<script setup lang="ts">
  import type { PeriodKind, Side } from "../types/activity"

  /** The whole of an Activity subpage: Spending and Income are the same view of opposite sides. */
  const props = defineProps<{ side: Side }>()

  const COPY = {
    spending: {
      title: "Spending",
      description: "Money out, by category and by account.",
      path: "/activity",
      short: "Money out",
      chart: "Where it went",
      error: "Could not load spending",
      empty: "No spending",
      emptyDescription: "There are no spending transactions in this period.",
    },
    income: {
      title: "Income",
      description: "Money in, by category and by account.",
      path: "/activity/income",
      short: "Money in",
      chart: "Sources",
      error: "Could not load income",
      empty: "No income",
      emptyDescription: "There are no income transactions in this period.",
    },
  }
  const copy = computed(() => COPY[props.side])

  const route = useRoute()
  const one = (value: unknown) => (typeof value === "string" && value ? value : undefined)
  const period = computed(() => ({ period: one(route.query.period), at: one(route.query.at) }))

  const { data: activity, error } = await useActivity(() => ({ side: props.side, ...period.value }))

  // Each page of the section, with its total for the period on show. Switching keeps the
  // period, so the two can be compared like for like.
  const sideItems = computed(() =>
    (["spending", "income"] as const).map((side) => {
      const current = side === props.side
      const total = activity.value && (current ? activity.value.total : activity.value.counterpart)
      return {
        label: COPY[side].title,
        description: COPY[side].short,
        value: activity.value && total !== undefined ? formatMoney(total, activity.value.currency) : undefined,
        to: { path: COPY[side].path, query: period.value },
        current,
      }
    }),
  )

  const PERIODS: { kind: PeriodKind; label: string; unit: string }[] = [
    { kind: "month", label: "Month", unit: "Month" },
    { kind: "quarter", label: "Quarter", unit: "Quarter" },
    { kind: "year", label: "Year", unit: "Year" },
    { kind: "ytd", label: "YTD", unit: "Year" },
    { kind: "all", label: "All time", unit: "Period" },
  ]

  // Switching the kind of period drops `at`, so the new one opens on the latest data.
  const periodItems = computed(() =>
    PERIODS.map(({ kind, label }) => ({ label, to: { query: { period: kind } }, current: activity.value?.kind === kind })),
  )
  const unit = computed(() => PERIODS.find(({ kind }) => kind === activity.value?.kind)?.unit ?? "Period")
  const stepTo = (at: string | null | undefined) => (at ? { query: { period: activity.value?.kind, at } } : undefined)

  useHead({ title: () => copy.value.title })
</script>

<template>
  <DStack :gap="10">
    <DStack as="header" :gap="2">
      <DTitleMenu label="Activity" :title="copy.title" :items="sideItems" />
      <DText as="p" variant="body" tone="secondary">{{ copy.description }}</DText>
    </DStack>

    <DCard v-if="error" tone="danger" :heading="copy.error" :description="error.message" />
    <template v-else-if="activity">
      <div class="toolbar">
        <DStepper :unit="unit" :label="activity.label" :previous="stepTo(activity.previous)" :next="stepTo(activity.next)" />
        <DSegmented label="Period" :items="periodItems" />
      </div>

      <DEmpty v-if="activity.count === 0" :heading="copy.empty" :description="copy.emptyDescription" />
      <template v-else>
        <ActivitySummary :activity="activity" />
        <ActivityChart :heading="copy.chart" :slices="activity.chart" :currency="activity.currency" />
        <ActivityBreakdown
          heading="By category"
          :rows="activity.categories"
          :currency="activity.currency"
          :compared-with="activity.comparison?.label"
          :lower-is-better="side === 'spending'"
        />
        <ActivityBreakdown
          heading="By account"
          :rows="activity.accounts"
          :currency="activity.currency"
          :compared-with="activity.comparison?.label"
          :lower-is-better="side === 'spending'"
        />
      </template>
    </template>
  </DStack>
</template>

<style scoped lang="scss">
  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-6) var(--space-8);
  }
</style>
