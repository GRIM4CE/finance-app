<script setup lang="ts">
  import { icons, type IconName } from "../icons"

  defineProps<{ name: IconName }>()
</script>

<template>
  <span class="icon" aria-hidden="true" v-html="icons[name]" />
</template>

<style scoped lang="scss">
  .icon {
    display: block;
    flex: none;
    width: 1.25rem;
    height: 1.25rem;
  }

  .icon :deep(svg) {
    display: block;
    width: 100%;
    height: 100%;
  }
</style>
