<script setup lang="ts">
  const model = defineModel<boolean>({ required: true })

  defineProps<{ label: string; hint?: string }>()

  const inputId = useId()
  const hintId = useId()
</script>

<template>
  <div class="check">
    <input :id="inputId" v-model="model" type="checkbox" class="box" :aria-describedby="hint ? hintId : undefined" />
    <div class="text">
      <label :for="inputId" class="label t-small-strong">{{ label }}</label>
      <span v-if="hint" :id="hintId" class="hint t-caption">{{ hint }}</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
  .check {
    display: flex;
    align-items: flex-start;
    gap: var(--space-4);
  }

  .box {
    flex: none;
    width: var(--space-7);
    height: var(--space-7);
    margin: var(--space-1) 0 0;
    accent-color: var(--accent);
    cursor: pointer;
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    min-width: 0;
  }

  .label {
    color: var(--text-primary);
    cursor: pointer;
  }

  .hint {
    color: var(--text-tertiary);
    overflow-wrap: anywhere;
  }
</style>
