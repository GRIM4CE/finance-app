<script setup lang="ts">
  useHead({ titleTemplate: (title) => (title ? `${title} · Finance` : "Finance") })
</script>

<template>
  <NuxtPwaManifest />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
