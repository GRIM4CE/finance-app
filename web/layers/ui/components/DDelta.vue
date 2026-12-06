<script setup lang="ts">
  /**
   * A change over a period: an optional label, the amount, and an optional percentage.
   * `stacked` puts the amount over the label and percentage, at a fixed width so a list of them forms a column.
   */
  defineProps<{
    stacked?: boolean
    label?: string
    amount: string
    percent?: string
    tone?: "success" | "danger"
  }>()
</script>

<template>
  <span class="delta" :class="{ stacked }">
    <span v-if="label" class="label t-caption">{{ label }}</span>
    <span class="amount t-mono-sm" :class="tone && `tone-${tone}`">{{ amount }}</span>
    <span v-if="percent" class="percent t-mono-sm">{{ percent }}</span>
  </span>
</template>

<style scoped lang="scss">
  .delta {
    display: inline-flex;
    align-items: baseline;
    gap: var(--space-2);
    white-space: nowrap;
  }

  .stacked {
    display: inline-grid;
    grid-template: "amount amount" "label percent" / 1fr auto;
    gap: var(--space-2) 0;
    min-width: 6.75rem;

    .amount { grid-area: amount; justify-self: end; }
    .label { grid-area: label; justify-self: end; }
    .percent { grid-area: percent; margin-left: var(--space-2); }
  }

  .label,
  .amount,
  .percent { color: var(--text-tertiary); }

  .tone-success { color: var(--success); }
  .tone-danger { color: var(--danger); }
</style>
