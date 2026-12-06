<script setup lang="ts">
  const route = useRoute()

  const one = (value: unknown) => (typeof value === "string" && value ? value : undefined)
  const query = computed(() => ({
    month: one(route.query.month),
    account: one(route.query.account),
    category: one(route.query.category),
  }))

  const { data: transactions, error } = await useTransactions(query)

  /** A filter bound to one query parameter; choosing "all" removes it from the URL. */
  function filter(name: "account" | "category") {
    return computed({
      get: () => query.value[name] ?? "",
      set: (value: string) => navigateTo({ query: { ...route.query, [name]: value || undefined } }),
    })
  }
  const account = filter("account")
  const category = filter("category")

  const accountOptions = computed(() => [{ value: "", label: "All accounts" }, ...(transactions.value?.accounts ?? [])])
  const categoryOptions = computed(() => [
    { value: "", label: "All categories" },
    { value: "none", label: "Uncategorized" },
    ...(transactions.value?.categories ?? []),
  ])

  const monthLink = (month: string | null | undefined) => (month ? { query: { ...route.query, month } } : undefined)

  useHead({ title: "Transactions" })
</script>

<template>
  <DStack :gap="10">
    <DStack as="header" :gap="2">
      <DText as="h1" variant="h1">Transactions</DText>
      <DText as="p" variant="body" tone="secondary">Every transaction across your accounts, a month at a time.</DText>
    </DStack>

    <DCard v-if="error" tone="danger" heading="Could not load transactions" :description="error.message" />
    <template v-else-if="transactions">
      <div class="toolbar">
        <nav class="months" aria-label="Month">
          <DButton
            variant="ghost"
            :to="monthLink(transactions.previousMonth)"
            :disabled="!transactions.previousMonth"
            aria-label="Previous month"
            class="step"
          >
            <DIcon name="chevron-left" />
          </DButton>
          <DText variant="h3" tone="primary" class="month">{{ formatMonth(transactions.month) }}</DText>
          <DButton
            variant="ghost"
            :to="monthLink(transactions.nextMonth)"
            :disabled="!transactions.nextMonth"
            aria-label="Next month"
            class="step"
          >
            <DIcon name="chevron-right" />
          </DButton>
        </nav>
        <div class="filters">
          <DSelect v-model="account" label="Account" :options="accountOptions" />
          <DSelect v-model="category" label="Category" :options="categoryOptions" />
        </div>
      </div>

      <DEmpty
        v-if="transactions.days.length === 0"
        heading="No transactions"
        description="Nothing matches this month and these filters."
      />
      <template v-else>
        <TransactionsSummary :totals="transactions.totals" />
        <TransactionsList :days="transactions.days" />
      </template>
    </template>
  </DStack>
</template>

<style scoped lang="scss">
  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--space-6) var(--space-8);
  }

  .months {
    display: flex;
    align-items: center;
    gap: var(--space-5);
  }

  // An icon alone needs even padding, not a text button's wide sides.
  .step { padding: var(--space-3); }

  .month {
    min-width: 9.5rem;
    text-align: center;
  }

  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-5);
    min-width: 0;
  }
</style>
