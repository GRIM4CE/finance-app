<script setup lang="ts">
  import type { Activity } from "../types/activity"

  const props = defineProps<{ activity: Activity }>()

  const spending = computed(() => props.activity.side === "spending")
</script>

<template>
  <DCard>
    <div class="top">
      <div class="total">
        <DText variant="eyebrow" tone="secondary">{{ spending ? "Total out" : "Total in" }} · {{ activity.currency }}</DText>
        <DText variant="figure-lg" tone="primary">{{ formatMoney(activity.total, activity.currency) }}</DText>
      </div>
      <dl class="sides">
        <div class="side">
          <dt class="t-small">{{ spending ? "Money in" : "Money out" }}</dt>
          <dd class="t-mono">{{ formatMoney(activity.counterpart, activity.currency) }}</dd>
        </div>
        <div class="side">
          <dt class="t-small">Transactions</dt>
          <dd class="t-mono">{{ activity.count.toLocaleString("en-US") }}</dd>
        </div>
      </dl>
    </div>
    <!-- A fixed line, so the card is the same height whether or not there is a period to compare with. -->
    <div class="compare">
      <DDelta
        v-if="activity.comparison"
        :label="`vs ${activity.comparison.label}`"
        v-bind="deltaProps(activity.comparison.change, activity.currency, { lowerIsBetter: spending })"
      />
      <DText v-else variant="caption" tone="tertiary">No earlier period to compare with</DText>
    </div>
  </DCard>
</template>

<style scoped lang="scss">
  .top {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-5) var(--space-8);
  }

  .compare {
    display: flex;
    align-items: center;
    min-height: var(--space-8);
  }

  .total {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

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
    dd { margin: 0; color: var(--text-primary); text-align: right; }
  }
</style>
