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

<style scoped>
  .page {
    width: 100%;
    margin-inline: auto;
    padding-top: var(--page-pad-t);
    padding-right: max(var(--page-pad-x), env(safe-area-inset-right));
    padding-bottom: max(var(--page-pad-b), env(safe-area-inset-bottom));
    padding-left: max(var(--page-pad-x), env(safe-area-inset-left));
  }

  .measure-content { max-width: var(--content-max); }
  .measure-reading { max-width: var(--reading-max); }
  .measure-dense { max-width: var(--dense-max); }
  .measure-shell { max-width: var(--shell-max); }
</style>
