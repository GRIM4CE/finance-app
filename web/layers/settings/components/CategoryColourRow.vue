<script setup lang="ts">
  import type { CategoryColour } from "../types/settings"

  const props = defineProps<{ category: CategoryColour; slots: string[] }>()
  const emit = defineEmits<{ saved: [category: CategoryColour] }>()

  const HUES = ["Blue", "Orange", "Aqua", "Yellow", "Magenta", "Green", "Violet"]
  const SHADES = ["", "Light", "Deep"]

  const slotName = (slot: string) => {
    const index = Number(slot.replace("series-", "")) - 1
    const hue = HUES[index % HUES.length] ?? slot
    const shade = SHADES[Math.floor(index / HUES.length)]
    return shade ? `${shade} ${hue.toLowerCase()}` : hue
  }

  const choice = ref(props.category.colorSlot ?? "")
  const saving = ref(false)
  const message = ref("")
  const failed = ref(false)
  const form = ref<HTMLFormElement>()

  async function focusChoice() {
    await nextTick()
    form.value?.querySelector<HTMLInputElement>("input:checked")?.focus()
  }

  const saved = computed(() => props.category.colorSlot ?? "")
  const dirty = computed(() => choice.value !== saved.value)
  watch(saved, (value) => (choice.value = value))

  const automaticName = computed(() => slotName(props.category.automaticSlot).toLowerCase())
  const options = computed(() => [
    {
      value: "",
      label: `Automatic, currently ${automaticName.value}`,
      swatch: props.category.automaticSlot,
      text: "Automatic",
    },
    ...props.slots.map((slot) => ({ value: slot, label: slotName(slot), swatch: slot })),
  ])

  const current = computed(() =>
    props.category.colorSlot
      ? `Chosen: ${slotName(props.category.colorSlot).toLowerCase()}.`
      : `No colour chosen. It gets ${automaticName.value} automatically.`,
  )
  const kind = computed(() => props.category.kind.charAt(0).toUpperCase() + props.category.kind.slice(1))
  const description = computed(() => `${kind.value} · ${current.value}`)

  watch(choice, () => {
    message.value = ""
    failed.value = false
  })

  async function save() {
    if (saving.value || !dirty.value) return
    saving.value = true
    message.value = ""
    failed.value = false
    try {
      const updated = await $fetch<CategoryColour>(`/api/settings/categories/${props.category.id}`, {
        method: "PATCH",
        body: { colorSlot: choice.value === "" ? null : choice.value },
      })
      emit("saved", updated)
      message.value = `Saved. ${updated.colorSlot ? `${updated.name} is now ${slotName(updated.colorSlot).toLowerCase()}.` : `${updated.name} is back to its automatic colour.`}`
    } catch {
      failed.value = true
      message.value = `Could not save the colour for ${props.category.name}. Try again.`
    } finally {
      saving.value = false
    }
    await focusChoice()
  }

  function reset() {
    choice.value = saved.value
    focusChoice()
  }
</script>

<template>
  <li class="category">
    <form ref="form" class="form" @submit.prevent="save">
      <DSwatches
        v-model="choice"
        :legend="category.name"
        :description="description"
        :options="options"
        :disabled="saving"
      />
      <div class="footer">
        <DText as="p" variant="small" :tone="failed ? 'danger' : 'secondary'" role="status" class="message">
          {{ message }}
        </DText>
        <div v-if="dirty" class="actions">
          <DButton variant="ghost" :disabled="saving" @click="reset">Cancel</DButton>
          <DButton type="submit" :disabled="saving">{{ saving ? "Saving…" : "Save colour" }}</DButton>
        </div>
      </div>
    </form>
  </li>
</template>

<style scoped lang="scss">
  .category {
    padding: var(--space-8) var(--space-9);
    border-bottom: var(--border-hairline) solid var(--hairline);

    &:last-child { border-bottom: none; }
  }

  .form {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
  }

  .footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
  }

  .message { margin: 0; }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
    margin-inline-start: auto;
  }
</style>
