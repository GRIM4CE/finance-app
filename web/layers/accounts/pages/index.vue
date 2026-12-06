<script setup lang="ts">
  const { data: accounts, error } = await useAccounts()

  useHead({ title: "Accounts" })
</script>

<template>
  <DStack :gap="9">
    <DStack as="header" :gap="2">
      <DText as="h1" variant="h1">Accounts</DText>
      <DText as="p" variant="body" tone="secondary">Current balance of every open account.</DText>
    </DStack>

    <DCard v-if="error" tone="danger" heading="Could not load accounts" :description="error.message" />
    <AccountsList v-else :accounts="accounts ?? []" />
  </DStack>
</template>
