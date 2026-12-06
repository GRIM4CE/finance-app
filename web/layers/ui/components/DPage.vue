<script setup lang="ts">
  const { measure = "dense", as = "div" } = defineProps<{
    measure?: "content" | "reading" | "dense" | "shell"
    as?: string
  }>()
</script>

<template>
  <component :is="as" class="page" :class="`measure-${measure}`">
    <slot />
  </component>
</template>

<style scoped lang="scss">
  .page {
    width: 100%;
    margin-inline: auto;
    padding-top: var(--page-pad-t);
    padding-right: max(var(--page-pad-x), env(safe-area-inset-right));
    padding-bottom: max(var(--page-pad-b), env(safe-area-inset-bottom));
    padding-left: max(var(--page-pad-x), env(safe-area-inset-left));
  }

  @include layout.measures;
</style>
