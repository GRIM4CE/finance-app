<script setup lang="ts">
  import type { CurrencyTotal } from "../types/portfolio"

  defineProps<{ totals: CurrencyTotal[] }>()
</script>

<template>
  <DCard>
    <div v-for="total in totals" :key="total.currency" class="currency">
      <div class="top">
        <div class="net">
          <DText variant="eyebrow" tone="secondary">Net worth ({{ total.currency }})</DText>
          <DText variant="figure-lg" tone="primary">{{ formatMoney(total.net, total.currency) }}</DText>
        </div>
        <dl class="sides">
          <div class="side">
            <dt class="t-small">Assets</dt>
            <dd class="t-mono">{{ formatMoney(total.assets, total.currency) }}</dd>
          </div>
          <div class="side">
            <dt class="t-small">Liabilities</dt>
            <dd class="t-mono" :class="{ owed: total.liabilities > 0 }">
              {{ formatMoney(0 - total.liabilities, total.currency) }}
            </dd>
          </div>
        </dl>
      </div>
      <div class="changes">
        <DDelta label="Past month" v-bind="deltaProps(total.month, total.currency)" />
        <DDelta label="Past year" v-bind="deltaProps(total.year, total.currency)" />
      </div>
    </div>
  </DCard>
</template>

<style scoped lang="scss">
  .currency {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);

    & + & {
      padding-top: var(--space-8);
      border-top: var(--border-hairline) solid var(--hairline);
    }
  }

  .top {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-5) var(--space-8);
  }

  .net {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  // Labels share one column and figures another, so both currencies line up.
  .sides {
    display: grid;
    grid-template-columns: auto auto;
    align-items: baseline;
    gap: var(--space-3) var(--space-6);
    margin: 0;
  }

  .side {
    display: contents;

    dt { color: var(--text-tertiary); }
    // A shared figure width keeps the labels of every currency on one edge.
    dd { min-width: 7.75rem; margin: 0; color: var(--text-primary); text-align: right; }
    dd.owed { color: var(--danger); }
  }

  .changes {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2) var(--space-12);
  }
</style>
