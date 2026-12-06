<script setup lang="ts">
  import type { IconName } from "../icons"

  /** With `icon`, the link shows the icon alone and `label` becomes its accessible name. */
  export type NavItem = { label: string; to: string; icon?: IconName }

  const { measure = "dense" } = defineProps<{
    wordmark: string
    items: NavItem[]
    measure?: "content" | "reading" | "dense" | "shell"
  }>()
</script>

<template>
  <header class="bar" :class="`measure-${measure}`">
    <NuxtLink to="/" class="wordmark t-wordmark">{{ wordmark }}</NuxtLink>
    <nav class="nav" aria-label="Primary">
      <NuxtLink
        v-for="item in items"
        :key="item.to"
        :to="item.to"
        class="link"
        :aria-label="item.icon ? item.label : undefined"
        :title="item.icon ? item.label : undefined"
      >
        <DIcon v-if="item.icon" :name="item.icon" />
        <template v-else>{{ item.label }}</template>
      </NuxtLink>
    </nav>
  </header>
</template>

<style scoped lang="scss">
  .bar {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-8);
    width: 100%;
    margin-inline: auto;
    padding-top: max(var(--space-9), env(safe-area-inset-top));
    padding-right: max(var(--page-pad-x), env(safe-area-inset-right));
    padding-bottom: var(--space-3);
    padding-left: max(var(--page-pad-x), env(safe-area-inset-left));
  }

  @include layout.measures;

  .wordmark { color: var(--text-primary); }

  .nav {
    display: flex;
    align-items: center;
    gap: var(--space-8);
    min-width: 0;
    overflow-x: auto;
  }

  .link {
    @include type.role(body-strong);
    @include interactive.link-colors($hover: var(--text-primary));
    flex: none;
    white-space: nowrap;

    &[aria-current="page"] {
      color: var(--text-primary);
      font-weight: var(--weight-strong);
    }
  }
</style>
