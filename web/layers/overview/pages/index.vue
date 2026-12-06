<script setup lang="ts">
  const { data: overview, error } = await useOverview()

  useHead({ title: "Overview" })
</script>

<template>
  <DStack :gap="10">
    <DStack as="header" :gap="2">
      <DText as="h1" variant="h1">Overview</DText>
      <DText as="p" variant="body" tone="secondary">Where things stand today.</DText>
    </DStack>

    <DCard v-if="error" tone="danger" heading="Could not load the overview" :description="error.message" />
    <OverviewBalances v-else-if="overview" :balances="overview.balances" />
  </DStack>
</template>
