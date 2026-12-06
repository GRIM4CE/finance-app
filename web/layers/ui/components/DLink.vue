<script setup lang="ts">
  import type { RouteLocationRaw } from "vue-router"

  defineProps<{ to: RouteLocationRaw }>()
</script>

<template>
  <NuxtLink :to="to" class="link"><slot /></NuxtLink>
</template>

<style scoped lang="scss">
  .link { @include interactive.link-colors; }
</style>
