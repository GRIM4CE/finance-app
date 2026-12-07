<script setup lang="ts">
  const model = defineModel<string>({ required: true })

  defineProps<{
    label: string
    options: { value: string; label: string }[]
    open: boolean
    createLabel?: string
    clearLabel?: string
    status?: string
  }>()

  const emit = defineEmits<{ pick: [value: string]; create: []; clear: [] }>()

  const input = ref<HTMLInputElement>()
  const list = ref<HTMLUListElement>()
  const inputId = useId()
  const listId = useId()
  const statusId = useId()

  function choose(done: () => void) {
    done()
    input.value?.focus()
  }

  const buttons = () => [...(list.value?.querySelectorAll<HTMLButtonElement>("button") ?? [])]

  function move(event: KeyboardEvent, step: 1 | -1) {
    const all = buttons()
    const at = all.indexOf(event.target as HTMLButtonElement)
    const next = at + step
    if (next < 0) input.value?.focus()
    else all[Math.min(next, all.length - 1)]?.focus()
  }
</script>

<template>
  <div class="picker">
    <label :for="inputId" class="label t-caption">{{ label }}</label>
    <div class="control">
      <input
        :id="inputId"
        ref="input"
        v-model="model"
        type="text"
        class="input"
        autocomplete="off"
        spellcheck="false"
        :aria-controls="open ? listId : undefined"
        :aria-describedby="status ? statusId : undefined"
        @keydown.down.prevent="buttons()[0]?.focus()"
      />
      <button v-if="clearLabel" type="button" class="clear t-small-strong" @click="choose(() => emit('clear'))">
        {{ clearLabel }}
      </button>
    </div>
    <p :id="statusId" class="status t-caption" aria-live="polite">{{ status }}</p>
    <ul
      v-if="open && (options.length > 0 || createLabel)"
      :id="listId"
      ref="list"
      class="options"
      role="list"
      :aria-label="`${label} suggestions`"
      @keydown.down.prevent="move($event, 1)"
      @keydown.up.prevent="move($event, -1)"
    >
      <li v-for="option in options" :key="option.value">
        <button type="button" class="option t-label" @click="choose(() => emit('pick', option.value))">
          {{ option.label }}
        </button>
      </li>
      <li v-if="createLabel">
        <button type="button" class="option create t-label" @click="choose(() => emit('create'))">
          {{ createLabel }}
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
  .picker {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    min-width: 0;
  }

  .label { color: var(--text-tertiary); }

  .control {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  .input {
    @include type.role(label);
    flex: 1;
    min-width: 0;
    padding: var(--space-3) var(--space-4);
    border: var(--border-hairline) solid var(--line-field);
    border-radius: var(--radius-field);
    background: var(--well);
    color: var(--text-primary);
    line-height: var(--leading-snug);

    @include mq.coarse-pointer { font-size: var(--text-body); }
  }

  .clear {
    @include interactive.control-reset;
    @include type.role(small-strong);
    @include interactive.link-colors;
    flex: none;
    padding: var(--space-3) var(--space-2);
  }

  .status {
    margin: 0;
    color: var(--text-tertiary);
  }

  .options {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    max-height: 15rem;
    margin: 0;
    padding: var(--space-1);
    border: var(--border-hairline) solid var(--line-outline);
    border-radius: var(--radius-panel);
    background: var(--well);
    list-style: none;
    overflow-y: auto;
  }

  .option {
    @include interactive.control-reset;
    @include type.role(label);
    display: block;
    width: 100%;
    padding: var(--space-4) var(--space-5);
    border-radius: var(--radius-focus);
    color: var(--text-primary);
    text-align: start;
    overflow-wrap: anywhere;

    &:hover { background: var(--hover-wash); }
  }

  .create { color: var(--accent); }
</style>
