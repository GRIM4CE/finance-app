<script setup lang="ts">
  useHead({ title: "Stocks" })
</script>

<template>
  <DStack :gap="9">
    <DStack as="header" :gap="2">
      <DText as="h1" variant="h1">Stocks</DText>
      <DText as="p" variant="body" tone="secondary">Performance and holdings.</DText>
    </DStack>

    <DEmpty heading="Nothing here yet" description="Stocks appear here once they have been built." />
  </DStack>
</template>
