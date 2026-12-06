<script setup lang="ts">
  export type TextVariant =
    | "display" | "h1" | "h2" | "h3" | "h4" | "wordmark"
    | "body" | "body-strong" | "label" | "small" | "small-strong"
    | "caption" | "eyebrow" | "figure" | "figure-lg" | "mono" | "mono-sm"

  export type TextTone =
    | "primary" | "secondary" | "tertiary" | "accent"
    | "success" | "warning" | "danger" | "info"

  const { variant = "body", tone, as = "span" } = defineProps<{
    variant?: TextVariant
    tone?: TextTone
    as?: string
  }>()
</script>

<template>
  <component :is="as" :class="[`t-${variant}`, tone && `tone-${tone}`]">
    <slot />
  </component>
</template>

<style scoped lang="scss">
  .tone-primary { color: var(--text-primary); }
  .tone-secondary { color: var(--text-secondary); }
  .tone-tertiary { color: var(--text-tertiary); }
  .tone-accent { color: var(--accent); }
  .tone-success { color: var(--success); }
  .tone-warning { color: var(--warning); }
  .tone-danger { color: var(--danger); }
  .tone-info { color: var(--info); }
</style>
