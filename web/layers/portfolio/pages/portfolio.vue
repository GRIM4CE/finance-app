<script setup lang="ts">
  useHead({ title: "Portfolio" })
</script>

<template>
  <DStack :gap="9">
    <DStack as="header" :gap="2">
      <DText as="h1" variant="h1">Portfolio</DText>
      <DText as="p" variant="body" tone="secondary">Net worth and balance history.</DText>
    </DStack>

    <DEmpty heading="Nothing here yet" description="The portfolio appears here once it has been built." />
  </DStack>
</template>
