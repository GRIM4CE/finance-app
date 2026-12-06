<script setup lang="ts">
  import type { NavItem } from "~~/layers/ui/components/DTopBar.vue"

  const nav: NavItem[] = [
    { label: "Overview", to: "/" },
    { label: "Activity", to: "/activity" },
    { label: "Planning", to: "/planning" },
    { label: "Stocks", to: "/stocks" },
    { label: "Transactions", to: "/transactions" },
    { label: "Portfolio", to: "/portfolio" },
    { label: "Settings", to: "/settings", icon: "cog" },
  ]
</script>

<template>
  <DTopBar wordmark="Finance" :items="nav" />
  <DPage as="main">
    <slot />
  </DPage>
</template>
