<script setup lang="ts">
  defineProps<{ heading: string; description?: string }>()
</script>

<template>
  <div class="empty">
    <span class="title t-h4">{{ heading }}</span>
    <p v-if="description" class="body t-small">{{ description }}</p>
  </div>
</template>

<style scoped lang="scss">
  .empty {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding: var(--space-10) var(--space-9);
    border: var(--border-hairline) dashed var(--hairline);
    border-radius: var(--radius-panel);
  }

  .title { color: var(--text-primary); }
  .body { max-width: 46ch; color: var(--text-secondary); }
</style>
