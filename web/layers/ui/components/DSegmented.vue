<script setup lang="ts">
  import type { RouteLocationRaw } from "vue-router"

  /** A row of mutually exclusive views, each a link, in one outlined group. The current one is tinted. */
  defineProps<{
    label: string
    items: { label: string; to: RouteLocationRaw; current: boolean }[]
  }>()
</script>

<template>
  <nav class="segmented" :aria-label="label">
    <NuxtLink
      v-for="item in items"
      :key="item.label"
      :to="item.to"
      class="item"
      :class="{ current: item.current }"
      :aria-current="item.current ? 'true' : undefined"
    >
      {{ item.label }}
    </NuxtLink>
  </nav>
</template>

<style scoped lang="scss">
  .segmented {
    display: inline-flex;
    gap: var(--space-1);
    max-width: 100%;
    padding: var(--space-1);
    border: var(--border-hairline) solid var(--hairline);
    border-radius: var(--radius-control);
    overflow-x: auto;
  }

  .item {
    @include interactive.control-reset;
    @include type.role(label);
    flex: none;
    padding: var(--space-3) var(--space-5);
    border-radius: var(--radius-focus);
    color: var(--text-tertiary);
    white-space: nowrap;
    transition:
      background-color var(--duration-base) var(--ease-standard),
      color var(--duration-base) var(--ease-standard);

    &:hover { background: var(--hover-wash); color: var(--text-primary); }
  }

  .current,
  .current:hover {
    background: var(--accent-tint-hover);
    color: var(--text-primary);
  }
</style>
