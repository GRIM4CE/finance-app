<script setup lang="ts">
  export type SwatchOption = { value: string; label: string; swatch: string; text?: string }

  const model = defineModel<string>({ required: true })

  defineProps<{ legend: string; description?: string; options: SwatchOption[]; disabled?: boolean }>()

  const name = useId()
  const descriptionId = useId()
</script>

<template>
  <fieldset class="swatches" :disabled="disabled" :aria-describedby="description ? descriptionId : undefined">
    <legend class="legend t-body-strong">{{ legend }}</legend>
    <p v-if="description" :id="descriptionId" class="description t-small">{{ description }}</p>
    <div class="options">
      <label
        v-for="option in options"
        :key="option.value"
        class="option"
        :class="{ wide: option.text }"
        :title="option.label"
      >
        <input v-model="model" type="radio" class="input" :name="name" :value="option.value" />
        <span class="chip">
          <span class="dot" :style="{ background: `var(--${option.swatch})` }">
            <span class="mark"><DIcon name="check" /></span>
          </span>
          <span v-if="option.text" class="text t-label" aria-hidden="true">{{ option.text }}</span>
        </span>
        <span class="sr-only">{{ option.label }}</span>
      </label>
    </div>
  </fieldset>
</template>

<style scoped lang="scss">
  .swatches {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    min-width: 0;
    margin: 0;
    padding: 0;
    border: none;

    &:disabled { opacity: var(--opacity-muted); }
  }

  .legend {
    float: left;
    width: 100%;
    padding: 0;
    color: var(--text-primary);
  }

  .description {
    margin: 0;
    color: var(--text-tertiary);
  }

  .options {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  .option {
    position: relative;
    display: flex;
    cursor: pointer;
  }

  .input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: inherit;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-1);
    border: var(--border-outline) solid transparent;
    border-radius: var(--radius-pill);
    transition: border-color var(--duration-base) var(--ease-standard);
  }

  .wide .chip {
    padding-inline-end: var(--space-4);
    border-color: var(--line-outline);
  }

  .dot {
    display: grid;
    place-items: center;
    width: var(--space-10);
    height: var(--space-10);
    border-radius: var(--radius-pill);
  }

  .mark {
    display: none;
    place-items: center;
    width: var(--space-7);
    height: var(--space-7);
    border-radius: var(--radius-pill);
    background: var(--ground);
    color: var(--text-primary);

    :deep(.icon) { width: var(--space-5); height: var(--space-5); }
  }

  .text { color: var(--text-secondary); }

  .option:hover .chip { border-color: var(--line-outline); }

  .input:checked + .chip { border-color: var(--text-primary); }
  .input:checked + .chip .mark { display: grid; }
  .input:checked + .chip .text { color: var(--text-primary); }

  .input:focus-visible + .chip {
    @include interactive.focus-ring;
  }
</style>
