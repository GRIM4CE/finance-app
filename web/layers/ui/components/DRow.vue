<script setup lang="ts">
  /** The `cells` slot holds extra columns: beside the figures on wide screens, on a line of their own below. */
  defineProps<{
    heading: string
    meta?: string
    value?: string
    valueTone?: "success" | "warning" | "danger"
    valueCaption?: string
    valueCaptionTone?: "warning"
  }>()
</script>

<template>
  <li class="row" :class="{ columns: $slots.cells }">
    <div class="main">
      <span class="title t-body-strong">{{ heading }}</span>
      <span v-if="meta" class="meta t-small">{{ meta }}</span>
    </div>
    <div v-if="$slots.cells" class="cells"><slot name="cells" /></div>
    <div v-if="value" class="figures">
      <span class="value t-mono" :class="valueTone && `tone-${valueTone}`">{{ value }}</span>
      <span v-if="valueCaption" class="caption t-small" :class="valueCaptionTone && `tone-${valueCaptionTone}`">
        {{ valueCaption }}
      </span>
    </div>
  </li>
</template>

<style scoped lang="scss">
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--space-4) var(--space-8);
    padding: var(--space-6) var(--space-9);
    border-bottom: var(--border-hairline) solid var(--hairline);
  }

  .row:last-child { border-bottom: none; }

  .main {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--space-1);
    min-width: 0;
  }

  .cells {
    display: flex;
    flex: 0 0 100%;
    order: 1;
    justify-content: flex-end;
    gap: var(--space-8);

    @include mq.up(lg) {
      flex: none;
      order: 0;
    }
  }

  .title,
  .meta {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .title { color: var(--text-primary); }
  .meta { color: var(--text-tertiary); }

  .figures {
    display: flex;
    flex: none;
    flex-direction: column;
    align-items: flex-end;
    gap: var(--space-1);
  }

  // Wide enough for a seven-figure amount, so the cells beside it line up from row to row.
  .columns .figures { min-width: 7.75rem; }

  .value { color: var(--text-primary); }
  .caption { color: var(--text-tertiary); white-space: nowrap; }

  .tone-success { color: var(--success); }
  .tone-warning { color: var(--warning); }
  .tone-danger { color: var(--danger); }
</style>
