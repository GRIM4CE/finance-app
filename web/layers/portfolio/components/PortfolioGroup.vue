<script setup lang="ts">
  import type { PortfolioAccount, PortfolioGroup } from "../types/portfolio"

  defineProps<{ group: PortfolioGroup }>()

  function caption(account: PortfolioAccount) {
    return account.recordedOn ? `as of ${formatDate(account.recordedOn)}` : "No balance recorded"
  }
</script>

<template>
  <DStack as="section" :gap="3">
    <header class="head">
      <DText as="h2" variant="eyebrow" tone="secondary">{{ group.label }}</DText>
      <span class="totals">
        <DText v-for="total in group.totals" :key="total.currency" variant="mono" tone="primary">
          {{ formatMoney(total.amount, total.currency) }}
        </DText>
      </span>
    </header>

    <DCard flush>
      <DList>
        <DRow
          v-for="account in group.accounts"
          :key="account.id"
          :heading="account.name"
          :meta="account.meta"
          :value="formatMoney(account.balance, account.currency)"
          :value-tone="account.liability || account.balance < 0 ? 'danger' : undefined"
          :value-caption="caption(account)"
          :value-caption-tone="account.stale ? 'warning' : undefined"
        >
          <template #cells>
            <DDelta stacked label="1M" v-bind="deltaProps(account.month, account.currency)" />
            <DDelta stacked label="1Y" v-bind="deltaProps(account.year, account.currency)" />
          </template>
        </DRow>
      </DList>
    </DCard>
  </DStack>
</template>

<style scoped lang="scss">
  .head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-2) var(--space-6);
    padding-inline: var(--space-1);
  }

  .totals {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--space-2) var(--space-6);
  }
</style>
