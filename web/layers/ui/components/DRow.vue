<script setup lang="ts">
  import type { RouteLocationRaw } from "vue-router"

  defineProps<{
    heading: string
    meta?: string
    value?: string
    valueTone?: "success" | "warning" | "danger"
    valueCaption?: string
    valueCaptionTone?: "warning"
    bar?: number
    compact?: boolean
    selectable?: boolean
    selectId?: string
    to?: RouteLocationRaw
  }>()

  defineEmits<{ select: [] }>()

  const metaId = useId()
  const valueId = useId()
</script>

<template>
  <li class="row" :class="{ columns: $slots.cells, compact, selectable: selectable || to }">
    <div class="main">
      <NuxtLink
        v-if="to"
        :to="to"
        class="title select t-body-strong"
        :aria-describedby="[meta && metaId, value && valueId].filter(Boolean).join(' ') || undefined"
      >
        {{ heading }}
      </NuxtLink>
      <button
        v-else-if="selectable"
        :id="selectId"
        type="button"
        class="title select t-body-strong"
        aria-haspopup="dialog"
        :aria-describedby="[meta && metaId, value && valueId].filter(Boolean).join(' ') || undefined"
        @click="$emit('select')"
      >
        {{ heading }}
      </button>
      <span v-else class="title t-body-strong">{{ heading }}</span>
      <span v-if="meta" :id="metaId" class="meta t-small">{{ meta }}</span>
    </div>
    <div v-if="$slots.cells" class="cells"><slot name="cells" /></div>
    <div v-if="value" class="figures">
      <span :id="valueId" class="value t-mono" :class="valueTone && `tone-${valueTone}`">{{ value }}</span>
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

  .selectable {
    position: relative;
    transition: background-color var(--duration-base) var(--ease-standard);

    &:hover { background: var(--hover-wash); }
  }

  .select {
    @include interactive.control-reset;
    @include type.role(body-strong);
    display: block;
    max-width: 100%;
    text-align: start;

    &::after {
      content: "";
      position: absolute;
      inset: 0;
    }

    &:focus-visible { outline: none; }

    &:focus-visible::after {
      @include interactive.focus-ring;
      outline-offset: calc(var(--ring-focus) * -1);
    }
  }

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

  .columns .figures { min-width: 7.75rem; }

  .value { color: var(--text-primary); }
  .caption { color: var(--text-tertiary); white-space: nowrap; }

  .tone-success { color: var(--success); }
  .tone-warning { color: var(--warning); }
  .tone-danger { color: var(--danger); }
</style>
