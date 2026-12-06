<script setup lang="ts">
  /** The `foot` slot is a full-width line under the row. */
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
  <li class="row">
    <div class="main">
      <span class="title t-body-strong">{{ heading }}</span>
      <span v-if="meta" class="meta t-small">{{ meta }}</span>
    </div>
    <div v-if="value" class="figures">
      <span class="value t-mono" :class="valueTone && `tone-${valueTone}`">{{ value }}</span>
      <span v-if="valueCaption" class="caption t-small" :class="valueCaptionTone && `tone-${valueCaptionTone}`">
        {{ valueCaption }}
      </span>
    </div>
    <div v-if="$slots.foot" class="foot"><slot name="foot" /></div>
  </li>
</template>

<style scoped lang="scss">
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-4) var(--space-6);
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

  .foot {
    display: flex;
    flex: 0 0 100%;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--space-1) var(--space-8);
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

  .value { color: var(--text-primary); }
  .caption { color: var(--text-tertiary); white-space: nowrap; }

  .tone-success { color: var(--success); }
  .tone-warning { color: var(--warning); }
  .tone-danger { color: var(--danger); }
</style>
