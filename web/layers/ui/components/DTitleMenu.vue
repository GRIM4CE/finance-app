<script setup lang="ts">
  import type { RouteLocationRaw } from "vue-router"

  /**
   * A page title that opens a list of the section's pages. Closed, it reads as a plain title.
   * The list floats over the page, so opening it and changing page move nothing.
   */
  defineProps<{
    /** Names the section for assistive tech, e.g. "Activity". */
    label: string
    title: string
    items: { label: string; description?: string; value?: string; to: RouteLocationRaw; current: boolean }[]
  }>()

  const open = ref(false)
  const root = ref<HTMLElement>()
  const id = useId()

  const closeOutside = (event: Event) => {
    if (!root.value?.contains(event.target as Node)) open.value = false
  }
  onMounted(() => document.addEventListener("pointerdown", closeOutside))
  onBeforeUnmount(() => document.removeEventListener("pointerdown", closeOutside))

  const route = useRoute()
  watch(() => route.fullPath, () => (open.value = false))
</script>

<template>
  <div ref="root" class="menu" @keydown.esc="open = false">
    <h1 class="heading t-h1">
      <button type="button" class="toggle" :aria-expanded="open" :aria-controls="id" @click="open = !open">
        {{ title }}
        <span class="chevron" :class="{ open }"><DIcon name="chevron-down" /></span>
      </button>
    </h1>
    <nav v-show="open" :id="id" class="list" :aria-label="label">
      <NuxtLink
        v-for="item in items"
        :key="item.label"
        :to="item.to"
        class="item"
        :class="{ current: item.current }"
        :aria-current="item.current ? 'page' : undefined"
        @click="open = false"
      >
        <span class="name t-body-strong">{{ item.label }}</span>
        <span v-if="item.value" class="value t-mono-sm">{{ item.value }}</span>
        <span v-if="item.description" class="description t-small">{{ item.description }}</span>
      </NuxtLink>
    </nav>
  </div>
</template>

<style scoped lang="scss">
  .menu { position: relative; }

  .heading { margin: 0; }

  .toggle {
    @include interactive.control-reset;
    display: inline-flex;
    align-items: center;
    gap: var(--space-4);
    font: inherit;
    color: var(--text-primary);
    border-radius: var(--radius-focus);
  }

  .chevron {
    display: grid;
    place-items: center;
    width: var(--space-10);
    height: var(--space-10);
    border: var(--border-outline) solid var(--line-outline);
    border-radius: var(--radius-pill);
    color: var(--text-secondary);
    transition:
      background-color var(--duration-base) var(--ease-standard),
      color var(--duration-base) var(--ease-standard);

    :deep(.icon) { width: var(--space-6); height: var(--space-6); }
  }

  .toggle:hover .chevron,
  .chevron.open {
    background: var(--accent-tint-hover);
    color: var(--text-primary);
  }

  .list {
    position: absolute;
    top: calc(100% + var(--space-3));
    left: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    width: min(21rem, 100%);
    padding: var(--space-1);
    border: var(--border-hairline) solid var(--line-outline);
    border-radius: var(--radius-panel);
    background: var(--surface);
  }

  .item {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    gap: var(--space-1) var(--space-5);
    padding: var(--space-4) var(--space-5);
    border-radius: var(--radius-focus);
    color: var(--text-primary);
    text-decoration: none;

    &:hover { background: var(--hover-wash); }
  }

  .value {
    grid-row: 1 / span 2;
    grid-column: 2;
    color: var(--text-secondary);
  }

  .description {
    grid-column: 1;
    color: var(--text-tertiary);
  }

  .current,
  .current:hover { background: var(--accent-tint-hover); }

  .current .value { color: var(--text-primary); }
</style>
