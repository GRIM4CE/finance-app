<script setup lang="ts">
  defineProps<{
    heading?: string
    description?: string
    tone?: "accent" | "success" | "warning" | "danger" | "info"
    flush?: boolean
  }>()
</script>

<template>
  <section class="card" :class="[tone && `tone-${tone}`, { flush }]">
    <div v-if="heading || description || $slots.end" class="head">
      <div class="titles">
        <span v-if="heading" class="title t-h4">{{ heading }}</span>
        <span v-if="description" class="description t-small">{{ description }}</span>
      </div>
      <div v-if="$slots.end" class="end"><slot name="end" /></div>
    </div>
    <slot />
  </section>
</template>

<style scoped lang="scss">
  .card {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
    padding: var(--space-8) var(--space-9);
    border: var(--border-hairline) solid var(--hairline);
    border-radius: var(--radius-card);
    background: var(--surface);
  }

  /* Rows carry their own padding and hairlines, so the card gives up both.
     `clip` rounds the rows' corners without making the card a scroll container,
     which would stop a sticky group heading from following the page. */
  .flush {
    gap: 0;
    padding: 0;
    overflow: clip;
  }

  .flush > .head { padding: var(--space-8) var(--space-9) var(--space-6); }

  .head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-2) var(--space-4);
  }

  .titles {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    gap: var(--space-1);
    min-width: 0;
  }

  .title { color: var(--text-primary); }
  .description { color: var(--text-tertiary); text-wrap: pretty; }

  .end {
    display: flex;
    flex: none;
    align-items: baseline;
    gap: var(--space-3);
  }

  .tone-accent { border-color: var(--accent); background: var(--accent-tint); }
  .tone-success { border-color: var(--success); background: var(--success-fill); }
  .tone-warning { border-color: var(--warning); background: var(--warning-fill); }
  .tone-danger { border-color: var(--danger); background: var(--danger-fill); }
  .tone-info { border-color: var(--info); background: var(--info-fill); }
</style>
