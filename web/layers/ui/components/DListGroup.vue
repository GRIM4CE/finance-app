<script setup lang="ts">
  /** A labelled run of rows inside a <DList>. The heading stays in view while its rows scroll past. */
  defineProps<{ heading: string }>()
</script>

<template>
  <li class="group">
    <h3 class="heading t-eyebrow">{{ heading }}</h3>
    <ul class="rows" role="list">
      <slot />
    </ul>
  </li>
</template>

<style scoped lang="scss">
  .group + .group { border-top: var(--border-hairline) solid var(--hairline); }

  .heading {
    position: sticky;
    top: 0;
    z-index: 1;
    padding: var(--space-3) var(--space-9);
    border-bottom: var(--border-hairline) solid var(--hairline);
    background: var(--well);
    color: var(--text-secondary);
  }

  .rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }
</style>
