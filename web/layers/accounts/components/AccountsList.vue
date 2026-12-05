<script setup lang="ts">
  import type { Account, AccountKind } from "../types/account"

  defineProps<{ accounts: Account[] }>()

  const KIND_LABELS: Record<AccountKind, string> = {
    checking: "Checking",
    savings: "Savings",
    credit_card: "Credit card",
    brokerage: "Brokerage",
    retirement: "Retirement",
    hsa: "HSA",
    mortgage: "Mortgage",
    property: "Property",
  }

  function meta(account: Account) {
    return [KIND_LABELS[account.kind] ?? account.kind, account.institution].filter(Boolean).join(" · ")
  }
</script>

<template>
  <UiEmpty
    v-if="accounts.length === 0"
    heading="No accounts yet"
    description="Accounts appear here once they have been added."
  />
  <UiCard v-else flush>
    <UiList>
      <UiRow
        v-for="account in accounts"
        :key="account.id"
        :heading="account.name"
        :meta="meta(account)"
        :value="formatMoney(account.current_balance, account.currency)"
        :value-tone="account.current_balance < 0 ? 'danger' : undefined"
      />
    </UiList>
  </UiCard>
</template>
