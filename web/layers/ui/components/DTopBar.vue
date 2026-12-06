<script setup lang="ts">
  export type NavItem = { label: string; to: string }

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
      <NuxtLink v-for="item in items" :key="item.to" :to="item.to" class="link">
        {{ item.label }}
      </NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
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

  .measure-content { max-width: var(--content-max); }
  .measure-reading { max-width: var(--reading-max); }
  .measure-dense { max-width: var(--dense-max); }
  .measure-shell { max-width: var(--shell-max); }

  .wordmark,
  .wordmark:hover { color: var(--text-primary); }

  .nav {
    display: flex;
    align-items: baseline;
    gap: var(--space-8);
    min-width: 0;
    overflow-x: auto;
  }

  .link {
    flex: none;
    font-size: var(--text-body);
    font-weight: var(--weight-medium);
    line-height: var(--leading-tight);
    white-space: nowrap;
    color: var(--accent);
    transition: color var(--duration-base) var(--ease-standard);
  }

  .link:hover { color: var(--text-primary); }

  .link[aria-current="page"] {
    color: var(--text-primary);
    font-weight: var(--weight-strong);
  }
</style>
