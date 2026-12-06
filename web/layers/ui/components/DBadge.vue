<script setup lang="ts">
  defineProps<{ tone?: "success" | "warning" | "danger" | "info" }>()
</script>

<template>
  <span class="badge" :class="tone && `tone-${tone}`"><slot /></span>
</template>

<style scoped lang="scss">
  .badge {
    @include type.role(eyebrow);
    flex: none;
    padding: var(--space-1) var(--space-2);
    border: var(--border-hairline) solid var(--line-outline);
    border-radius: var(--radius-focus);
    color: var(--text-secondary);
    white-space: nowrap;
  }

  .tone-success { border-color: var(--success); background: var(--success-fill); color: var(--success); }
  .tone-warning { border-color: var(--warning); background: var(--warning-fill); color: var(--warning); }
  .tone-danger { border-color: var(--danger); background: var(--danger-fill); color: var(--danger); }
  .tone-info { border-color: var(--info); background: var(--info-fill); color: var(--info); }
</style>
