<script setup lang="ts">
  defineProps<{ heading: string; description?: string }>()

  const emit = defineEmits<{ close: [] }>()

  const dialog = ref<HTMLDialogElement>()
  const headingId = useId()
  const descriptionId = useId()

  onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog
    ref="dialog"
    class="dialog"
    :aria-labelledby="headingId"
    :aria-describedby="description ? descriptionId : undefined"
    @cancel.prevent="emit('close')"
    @close="emit('close')"
  >
    <div class="body">
      <header class="head">
        <h2 :id="headingId" class="heading t-h3">{{ heading }}</h2>
        <p v-if="description" :id="descriptionId" class="description t-small">{{ description }}</p>
      </header>
      <slot />
    </div>
  </dialog>
</template>

<style scoped lang="scss">
  .dialog {
    width: min(30rem, calc(100vw - 2 * var(--page-pad-x)));
    max-width: none;
    max-height: calc(100dvh - 2 * var(--space-12));
    margin: auto;
    padding: 0;
    border: var(--border-hairline) solid var(--line-outline);
    border-radius: var(--radius-modal);
    background: var(--surface);
    color: var(--text-primary);
    overflow-y: auto;

    &::backdrop { background: var(--scrim); }
  }

  .body {
    display: flex;
    flex-direction: column;
    gap: var(--space-8);
    padding: var(--space-8) var(--space-9);
  }

  .head {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .heading {
    margin: 0;
    color: var(--text-primary);
  }

  .description {
    margin: 0;
    color: var(--text-tertiary);
    overflow-wrap: anywhere;
  }
</style>
