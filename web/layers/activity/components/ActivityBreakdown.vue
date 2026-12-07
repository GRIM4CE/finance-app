<script setup lang="ts">
  import type { ActivityRow } from "../types/activity"

  defineProps<{
    heading: string
    rows: ActivityRow[]
    currency: string
    /** Names the earlier period each row is compared with, e.g. "2025". */
    comparedWith?: string
    /** True for spending, where a fall is the good direction. */
    lowerIsBetter?: boolean
  }>()
</script>

<template>
  <DStack as="section" :gap="3">
    <div class="heading">
      <DText as="h2" variant="eyebrow" tone="secondary">{{ heading }}</DText>
      <!-- Always present, so the heading is the same height when there is nothing to compare with. -->
      <DText variant="caption" tone="tertiary">{{ comparedWith ? `Change vs ${comparedWith}` : "\u00a0" }}</DText>
    </div>
    <DCard flush>
      <DList>
        <DRow
          v-for="row in rows"
          :key="row.key"
          :heading="row.name"
          :meta="formatShare(row.share)"
          :value="formatMoney(row.total, currency)"
          :bar="row.bar"
          compact
        >
          <template v-if="row.change && comparedWith" #cells>
            <DDelta stacked="lg" v-bind="deltaProps(row.change, currency, { lowerIsBetter })" />
          </template>
        </DRow>
      </DList>
    </DCard>
  </DStack>
</template>

<style scoped lang="scss">
  .heading {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-5);
    padding-inline: var(--space-1);
  }
</style>
