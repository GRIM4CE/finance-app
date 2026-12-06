<script setup lang="ts">
  useHead({ title: "Transactions" })
</script>

<template>
  <DStack :gap="9">
    <DStack as="header" :gap="2">
      <DText as="h1" variant="h1">Transactions</DText>
      <DText as="p" variant="body" tone="secondary">Every transaction across your accounts.</DText>
    </DStack>

    <DEmpty heading="Nothing here yet" description="Transactions appear here once they have been built." />
  </DStack>
</template>
