<script setup lang="ts">
  const { data: accounts, error } = await useAccounts()

  useHead({ title: "Accounts" })
</script>

<template>
  <UiStack :gap="9">
    <UiStack as="header" :gap="2">
      <UiText as="h1" variant="h1">Accounts</UiText>
      <UiText as="p" variant="body" tone="secondary">Current balance of every open account.</UiText>
    </UiStack>

    <UiCard v-if="error" tone="danger" heading="Could not load accounts" :description="error.message" />
    <AccountsList v-else :accounts="accounts ?? []" />
  </UiStack>
</template>
