<script setup lang="ts">
  import type { TransactionDay } from "../types/transactions"

  defineProps<{ days: TransactionDay[] }>()
</script>

<template>
  <DCard flush>
    <DList>
      <DListGroup v-for="day in days" :key="day.date" :heading="formatDay(day.date)">
        <DRow
          v-for="transaction in day.transactions"
          :key="transaction.id"
          :heading="transaction.title"
          :meta="transaction.meta"
          :value="formatSignedMoney(transaction.amount, transaction.currency)"
          :value-tone="transaction.amount > 0 ? 'success' : undefined"
        />
      </DListGroup>
    </DList>
  </DCard>
</template>
