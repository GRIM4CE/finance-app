<script setup lang="ts">
  useHead({ title: "Planning" })
</script>

<template>
  <DStack :gap="9">
    <DStack as="header" :gap="2">
      <DText as="h1" variant="h1">Planning</DText>
      <DText as="p" variant="body" tone="secondary">Budget, savings and taxes.</DText>
    </DStack>

    <DEmpty heading="Nothing here yet" description="Planning appears here once it has been built." />
  </DStack>
</template>
