<script setup lang="ts">
  const nav = [{ label: "Accounts", to: "/" }]
</script>

<template>
  <UiTopBar wordmark="Finance" :items="nav" />
  <UiPage as="main">
    <slot />
  </UiPage>
</template>
