<script setup lang="ts">
  type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 12 | 14 | 16

  const { gap = 7, as = "div" } = defineProps<{ gap?: Step; as?: string }>()
</script>

<template>
  <component :is="as" class="stack" :style="{ gap: `var(--space-${gap})` }">
    <slot />
  </component>
</template>

<style scoped lang="scss">
  .stack {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
</style>
