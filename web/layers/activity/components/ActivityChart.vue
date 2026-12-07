<script setup lang="ts">
  import type { ActivitySlice } from "../types/activity"

  const props = defineProps<{ heading: string; slices: ActivitySlice[]; currency: string }>()

  const segments = computed(() =>
    props.slices.map((slice) => ({
      key: slice.key,
      series: slice.series,
      fraction: slice.fraction,
      label: `${slice.name}: ${formatMoney(slice.total, props.currency)}, ${formatShare(slice.fraction)}`,
    })),
  )
  const label = computed(() => `${props.heading}, by category. ${segments.value.map((segment) => segment.label).join(". ")}.`)
</script>

<template>
  <DCard>
    <div class="chart">
      <DDonut :label="label" :segments="segments">
        <DText variant="eyebrow" tone="secondary">{{ heading }}</DText>
      </DDonut>
      <ul class="legend">
        <li v-for="slice in slices" :key="slice.key" class="item">
          <span class="swatch" :style="{ background: `var(--series-${slice.series})` }" aria-hidden="true" />
          <span class="name t-body">{{ slice.name }}</span>
          <span class="amount t-mono-sm">{{ formatMoney(slice.total, currency) }}</span>
          <span class="share t-mono-sm">{{ formatShare(slice.fraction) }}</span>
        </li>
      </ul>
    </div>
  </DCard>
</template>

<style scoped lang="scss">
  .chart {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--space-8) var(--space-10);
  }

  // Tall enough for six rows, the most there can be, so the card keeps its height when a
  // period or side has fewer.
  .legend {
    flex: 1 1 16rem;
    display: grid;
    grid-template-columns: auto 1fr auto auto;
    align-content: start;
    align-items: center;
    min-height: 11.75rem;
    gap: var(--space-4) var(--space-5);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .item { display: contents; }

  .swatch {
    width: var(--space-4);
    height: var(--space-4);
    border-radius: var(--radius-pill);
  }

  .name {
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .amount { color: var(--text-primary); text-align: right; }

  .share {
    min-width: 2.5rem;
    color: var(--text-tertiary);
    text-align: right;
  }
</style>
