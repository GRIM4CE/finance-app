<script setup lang="ts">
  useHead({ titleTemplate: (title) => (title ? `${title} · Finance` : "Finance") })
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
