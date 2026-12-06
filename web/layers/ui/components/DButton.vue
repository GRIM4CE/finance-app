<script setup lang="ts">
  import type { RouteLocationRaw } from "vue-router"

  /** With `to`, renders a link that looks like a button; `type` and `disabled` then do not apply. */
  const { variant = "primary", type = "button" } = defineProps<{
    variant?: "primary" | "ghost"
    to?: RouteLocationRaw
    type?: "button" | "submit" | "reset"
    disabled?: boolean
  }>()
</script>

<template>
  <NuxtLink v-if="to" :to="to" class="button" :class="variant"><slot /></NuxtLink>
  <button v-else :type="type" :disabled="disabled" class="button" :class="variant"><slot /></button>
</template>

<style scoped lang="scss">
  .button {
    @include interactive.control-reset;
    @include type.role(label);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-3);
    padding: var(--space-5) var(--space-8);
    border: var(--border-outline) solid transparent;
    border-radius: var(--radius-pill);
    white-space: nowrap;
    transition:
      background-color var(--duration-base) var(--ease-standard),
      border-color var(--duration-base) var(--ease-standard);

    // The global ring squares its corners; a pill keeps its own.
    &:focus-visible { border-radius: var(--radius-pill); }

    &:disabled {
      opacity: var(--opacity-disabled);
      cursor: not-allowed;
    }
  }

  .primary {
    background: var(--accent);
    color: var(--on-accent);

    &:hover:not(:disabled) { background: var(--accent-press); }
  }

  .ghost {
    border-color: var(--line-outline);
    color: var(--text-primary);

    &:hover:not(:disabled) { background: var(--hover-wash); }
  }
</style>
