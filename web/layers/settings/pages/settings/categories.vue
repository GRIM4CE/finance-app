<script setup lang="ts">
  import type { CategoryColour, CategoryKind } from "../../types/settings"

  const { data, error } = await useCategoryColours()

  const KINDS: { kind: CategoryKind; heading: string }[] = [
    { kind: "spending", heading: "Spending" },
    { kind: "income", heading: "Income" },
    { kind: "transfer", heading: "Transfers" },
  ]

  const groups = computed(() =>
    KINDS.map((group) => ({
      ...group,
      categories: data.value?.categories.filter((category) => category.kind === group.kind) ?? [],
    })).filter((group) => group.categories.length > 0),
  )

  function saved(updated: CategoryColour) {
    if (!data.value) return
    data.value = {
      ...data.value,
      categories: data.value.categories.map((category) => (category.id === updated.id ? updated : category)),
    }
  }

  useHead({ title: "Category colours" })
</script>

<template>
  <DStack :gap="10">
    <DStack as="header" :gap="2">
      <DText as="p" variant="small"><DLink to="/settings">Settings</DLink></DText>
      <DText as="h1" variant="h1">Category colours</DText>
      <DText as="p" variant="body" tone="secondary">
        Pick the colour each category gets on the Spending and Income charts, on every device. A category with no
        colour chosen gets one automatically. Only the five largest categories in a period get their own slice.
      </DText>
    </DStack>

    <DCard v-if="error" tone="danger" heading="Could not load categories" :description="error.message" />
    <template v-else-if="data">
      <DEmpty v-if="groups.length === 0" heading="No categories" description="There are no categories to colour yet." />
      <DStack v-for="group in groups" :key="group.kind" as="section" :gap="3" :aria-labelledby="`kind-${group.kind}`">
        <DText :id="`kind-${group.kind}`" as="h2" variant="eyebrow" tone="secondary" class="heading">
          {{ group.heading }}
        </DText>
        <DCard flush>
          <DList>
            <CategoryColourRow
              v-for="category in group.categories"
              :key="category.id"
              :category="category"
              :slots="data.slots"
              @saved="saved"
            />
          </DList>
        </DCard>
      </DStack>
    </template>
  </DStack>
</template>

<style scoped lang="scss">
  .heading { padding-inline: var(--space-1); }
</style>
