<script setup lang="ts">
  useHead({ title: "Activity" })
</script>

<template>
  <DStack :gap="9">
    <DStack as="header" :gap="2">
      <DText as="h1" variant="h1">Activity</DText>
      <DText as="p" variant="body" tone="secondary">Bills, spending and income.</DText>
    </DStack>

    <DEmpty heading="Nothing here yet" description="Activity appears here once it has been built." />
  </DStack>
</template>
