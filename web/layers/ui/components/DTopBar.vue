<script setup lang="ts">
  import type { IconName } from "../icons"

  /** With `icon`, the link shows the icon alone and `label` becomes its accessible name. */
  export type NavItem = { label: string; to: string; icon?: IconName }

  const { measure = "dense" } = defineProps<{
    wordmark: string
    items: NavItem[]
    measure?: "content" | "reading" | "dense" | "shell"
  }>()

  // A link stays current on its subpages, such as Activity on /activity/income.
  const route = useRoute()
  const isCurrent = (to: string) => route.path === to || route.path.startsWith(`${to}/`)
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
        :class="{ current: isCurrent(item.to) }"
        :aria-label="item.icon ? item.label : undefined"
        :title="item.icon ? item.label : undefined"
      >
        <DIcon v-if="item.icon" :name="item.icon" />
        <span v-else class="label" :data-label="item.label">{{ item.label }}</span>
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

    // The label always takes the width of its bold form, so making a link current moves nothing.
    .label {
      display: inline-flex;
      flex-direction: column;
      align-items: center;

      &::after {
        content: attr(data-label);
        height: 0;
        overflow: hidden;
        font-weight: var(--weight-strong);
        visibility: hidden;
        user-select: none;
      }
    }

    &.current {
      color: var(--text-primary);
      font-weight: var(--weight-strong);
    }
  }
</style>
