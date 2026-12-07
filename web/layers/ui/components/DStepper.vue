<script setup lang="ts">
  import type { RouteLocationRaw } from "vue-router"

  defineProps<{
    label: string
    unit: string
    previous?: RouteLocationRaw
    next?: RouteLocationRaw
  }>()
</script>

<template>
  <nav class="stepper" :aria-label="unit">
    <DButton variant="ghost" :to="previous" :disabled="!previous" :aria-label="`Previous ${unit.toLowerCase()}`" class="step">
      <DIcon name="chevron-left" />
    </DButton>
    <span class="label t-h3">{{ label }}</span>
    <DButton variant="ghost" :to="next" :disabled="!next" :aria-label="`Next ${unit.toLowerCase()}`" class="step">
      <DIcon name="chevron-right" />
    </DButton>
  </nav>
</template>

<style scoped lang="scss">
  .stepper {
    display: flex;
    align-items: center;
    gap: var(--space-5);
  }

  .stepper .step { padding: var(--space-3); }

  .label {
    min-width: 9.5rem;
    color: var(--text-primary);
    text-align: center;
  }
</style>
