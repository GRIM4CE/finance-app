<script setup lang="ts">
  useHead({ title: "Settings" })
</script>

<template>
  <DStack :gap="9">
    <DStack as="header" :gap="2">
      <DText as="h1" variant="h1">Settings</DText>
      <DText as="p" variant="body" tone="secondary">Account and app preferences.</DText>
    </DStack>

    <DCard flush>
      <DList>
        <DRow
          heading="Category colours"
          meta="The colour each category gets on the Spending and Income charts."
          to="/settings/categories"
        />
      </DList>
    </DCard>
  </DStack>
</template>
