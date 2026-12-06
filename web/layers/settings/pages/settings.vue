<script setup lang="ts">
  useHead({ title: "Settings" })
</script>

<template>
  <DStack :gap="9">
    <DStack as="header" :gap="2">
      <DText as="h1" variant="h1">Settings</DText>
      <DText as="p" variant="body" tone="secondary">Account and app preferences.</DText>
    </DStack>

    <DEmpty heading="Nothing here yet" description="Settings appear here once they have been built." />
  </DStack>
</template>
