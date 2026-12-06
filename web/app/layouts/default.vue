<script setup lang="ts">
  const nav = [{ label: "Accounts", to: "/" }]
</script>

<template>
  <DTopBar wordmark="Finance" :items="nav" />
  <DPage as="main">
    <slot />
  </DPage>
</template>
