<script setup lang="ts">
  import type { PeriodTotal } from "../types/transactions"

  defineProps<{ totals: PeriodTotal[] }>()
</script>

<template>
  <DCard>
    <dl v-for="total in totals" :key="total.currency" class="stats">
      <div class="stat">
        <dt class="t-small">Income</dt>
        <dd class="t-figure income">{{ formatMoney(total.income, total.currency) }}</dd>
      </div>
      <div class="stat">
        <dt class="t-small">Spending</dt>
        <dd class="t-figure">{{ formatMoney(total.spending, total.currency) }}</dd>
      </div>
      <div class="stat">
        <dt class="t-small">Net</dt>
        <dd class="t-figure" :class="{ loss: total.net < 0 }">{{ formatSignedMoney(total.net, total.currency) }}</dd>
      </div>
    </dl>
    <DText as="p" variant="caption" tone="tertiary">Transfers between accounts are not counted.</DText>
  </DCard>
</template>

<style scoped lang="scss">
  .stats {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-6) var(--space-8);
    margin: 0;
  }

  .stat {
    display: flex;
    flex: 1 1 9rem;
    flex-direction: column;
    gap: var(--space-3);

    dt { color: var(--text-tertiary); }
    dd { margin: 0; color: var(--text-primary); }
    dd.income { color: var(--success); }
    dd.loss { color: var(--danger); }
  }
</style>
