<script setup lang="ts">
  const { data: portfolio, error } = await usePortfolio()

  useHead({ title: "Portfolio" })
</script>

<template>
  <DStack :gap="12">
    <DStack as="header" :gap="2">
      <div class="title">
        <DText as="h1" variant="h1">Portfolio</DText>
        <DBadge v-if="portfolio?.staleCount" tone="warning">{{ portfolio.staleCount }} need update</DBadge>
      </div>
      <DText as="p" variant="body" tone="secondary">Based on the most recent recorded balance per account.</DText>
    </DStack>

    <DCard v-if="error" tone="danger" heading="Could not load the portfolio" :description="error.message" />
    <DEmpty
      v-else-if="!portfolio || portfolio.groups.length === 0"
      heading="No accounts yet"
      description="Accounts appear here once they have been added."
    />
    <template v-else>
      <PortfolioSummary :totals="portfolio.totals" />
      <PortfolioGroup v-for="group in portfolio.groups" :key="group.key" :group="group" />
    </template>
  </DStack>
</template>

<style scoped lang="scss">
  .title {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3) var(--space-6);
  }
</style>
