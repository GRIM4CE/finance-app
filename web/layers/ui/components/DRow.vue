<script setup lang="ts">
  /**
   * The `cells` slot holds extra columns: beside the figures on wide screens, on a line of their own below.
   * `bar` is a fraction from 0 to 1, drawn as a thin bar under the row so a list can be compared at a glance.
   * `compact` suits a single short cell: on small screens it sits under the value instead of on a line of its own.
   */
  defineProps<{
    heading: string
    meta?: string
    value?: string
    valueTone?: "success" | "warning" | "danger"
    valueCaption?: string
    valueCaptionTone?: "warning"
    bar?: number
    compact?: boolean
  }>()
</script>

<template>
  <li class="row" :class="{ columns: $slots.cells, compact }">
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
    <div v-if="bar !== undefined" class="bar" aria-hidden="true">
      <span class="fill" :style="{ width: `${Math.min(Math.max(bar, 0), 1) * 100}%` }" />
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

  // The row's text already gives the figure, so the bar is decoration for the eye only.
  .bar {
    flex: 0 0 100%;
    order: 2;
    height: var(--space-1);
    border-radius: var(--radius-pill);
    background: var(--tint-fill);
    overflow: hidden;
  }

  .fill {
    display: block;
    height: 100%;
    border-radius: var(--radius-pill);
    background: var(--accent);
  }

  .compact {
    @include mq.down(lg) {
      display: grid;
      grid-template: "main figures" "main cells" "bar bar" / 1fr auto;
      gap: var(--space-2) var(--space-6);
      padding-block: var(--space-5);

      .main { grid-area: main; align-self: start; }
      .figures { grid-area: figures; min-width: 0; }
      .cells { grid-area: cells; }
      .bar { grid-area: bar; margin-top: var(--space-2); }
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
