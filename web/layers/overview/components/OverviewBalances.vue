<script setup lang="ts">
  import type { BalanceFreshness } from "../types/overview"

  const props = defineProps<{ balances: BalanceFreshness }>()

  const description = computed(() => {
    const { stale, total, oldest } = props.balances
    if (stale === 0) return `All ${total} account balances were recorded in the last 30 days.`

    const count = `${stale} of ${total} account balances are more than 30 days old.`
    if (!oldest) return count
    const since = oldest.recordedOn ? `last recorded ${formatDate(oldest.recordedOn)}` : "never recorded"
    return `${count} Oldest: ${oldest.name}, ${since}.`
  })
</script>

<template>
  <DCard
    :tone="balances.stale > 0 ? 'warning' : undefined"
    :heading="balances.stale > 0 ? 'Balances need an update' : 'Balances are up to date'"
    :description="description"
  >
    <template #end><DLink to="/portfolio" class="t-small">Portfolio</DLink></template>
  </DCard>
</template>
