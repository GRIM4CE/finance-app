<script setup lang="ts">
  const model = defineModel<string>({ required: true })

  defineProps<{ label: string; options: { value: string; label: string }[] }>()
</script>

<template>
  <label class="field">
    <span class="label t-caption">{{ label }}</span>
    <select v-model="model" class="select">
      <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
    </select>
  </label>
</template>

<style scoped lang="scss">
  .field {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    min-width: 0;
  }

  .label { color: var(--text-tertiary); }

  .select {
    @include type.role(label);
    max-width: 100%;
    padding: var(--space-3) var(--space-4);
    border: var(--border-hairline) solid var(--line-field);
    border-radius: var(--radius-field);
    background: var(--well);
    color: var(--text-primary);
    line-height: var(--leading-snug);
    cursor: pointer;

    // The role's size would otherwise undo the global no-zoom floor for inputs.
    @include mq.coarse-pointer { font-size: var(--text-body); }
  }
</style>
