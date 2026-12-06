<script setup lang="ts">
  /** A change over a period: an optional label, the amount, and an optional percentage. */
  defineProps<{
    label?: string
    amount: string
    percent?: string
    tone?: "success" | "danger"
  }>()
</script>

<template>
  <span class="delta">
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

  .label,
  .amount,
  .percent { color: var(--text-tertiary); }

  .tone-success { color: var(--success); }
  .tone-danger { color: var(--danger); }
</style>
