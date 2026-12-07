<script setup lang="ts">
  import type { FilterOption, Payee, PayeeAlias, Transaction, TransactionEdit } from "../types/transactions"

  type Choice = { id: number | null; name: string }

  const props = defineProps<{ transaction: Transaction; categories: FilterOption[] }>()
  const emit = defineEmits<{ close: []; saved: [] }>()

  const choice = ref<Choice | null>(props.transaction.payee ? { ...props.transaction.payee } : null)
  const query = ref(choice.value?.name ?? "")
  const category = ref(props.transaction.categoryId ?? "")
  const everywhere = ref(false)
  const saving = ref(false)
  const errors = ref<string[]>([])

  const results = ref<Payee[]>([])
  const searching = ref(false)
  const term = computed(() => query.value.trim())
  const lookingUp = computed(() => term.value !== "" && term.value !== choice.value?.name)

  let request = 0
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(query, (value) => {
    if (value.trim() === "") choice.value = null
    clearTimeout(timer)
    const current = ++request
    if (!lookingUp.value) {
      results.value = []
      searching.value = false
      return
    }
    searching.value = true
    timer = setTimeout(async () => {
      try {
        const found = await $fetch<Payee[]>("/api/payees", { query: { q: term.value } })
        if (current === request) results.value = found
      } catch {
        if (current === request) results.value = []
      } finally {
        if (current === request) searching.value = false
      }
    }, 200)
  })
  onBeforeUnmount(() => clearTimeout(timer))

  const options = computed(() => results.value.map((payee) => ({ value: String(payee.id), label: payee.name })))
  const createLabel = computed(() => {
    if (!lookingUp.value || searching.value) return undefined
    const lower = term.value.toLowerCase()
    return results.value.some((payee) => payee.name.toLowerCase() === lower) ? undefined : `Create “${term.value}”`
  })
  const status = computed(() => {
    if (lookingUp.value) {
      if (searching.value) return "Searching…"
      const count = results.value.length
      return count === 0 ? "No names match." : `${count} ${count === 1 ? "name matches" : "names match"}.`
    }
    if (choice.value?.id === null) return `“${choice.value.name}” is new and will be created when you save.`
    return ""
  })

  function pick(value: string) {
    const payee = results.value.find((result) => String(result.id) === value)
    if (!payee) return
    choice.value = { ...payee }
    query.value = payee.name
  }

  function create() {
    choice.value = { id: null, name: term.value }
    query.value = term.value
  }

  function clear() {
    choice.value = null
    query.value = ""
  }

  const categoryOptions = computed(() => [{ value: "", label: "Uncategorized" }, ...props.categories])

  const canApplyEverywhere = computed(() => Boolean(props.transaction.description) && choice.value !== null)
  const everywhereHint = computed(() =>
    choice.value
      ? `Every transaction described exactly as “${props.transaction.description}” gets the name “${choice.value.name}”, including ones named by hand.`
      : undefined,
  )

  const FIELDS: Record<string, string> = { name: "Name", pattern: "This description", payee: "Name", category: "Category" }
  const fieldLabel = (field: string) => FIELDS[field] ?? field.charAt(0).toUpperCase() + field.slice(1).replace(/_/g, " ")

  function messagesFrom(error: unknown): string[] {
    const details = (error as { data?: { data?: unknown } }).data?.data
    if (details && typeof details === "object") {
      const lines = Object.entries(details as Record<string, unknown>).flatMap(([field, messages]) =>
        Array.isArray(messages) ? messages.map((message) => `${fieldLabel(field)} ${message}.`) : [],
      )
      if (lines.length > 0) return lines
    }
    return ["Something went wrong. Try again."]
  }

  async function save() {
    if (saving.value) return
    errors.value = []

    if (term.value !== (choice.value?.name ?? "")) {
      errors.value = ["Pick a name from the list, create a new one, or clear the name."]
      return
    }

    const original = props.transaction
    const payeeChanged = choice.value?.id === null || (choice.value?.id ?? null) !== (original.payee?.id ?? null)
    const categoryChanged = category.value !== (original.categoryId ?? "")
    const applyEverywhere = everywhere.value && canApplyEverywhere.value

    if (!payeeChanged && !categoryChanged && !applyEverywhere) {
      emit("close")
      return
    }

    saving.value = true
    let changed = false
    let step = "Could not create the name:"
    try {
      if (choice.value?.id === null) {
        const created = await $fetch<Payee>("/api/payees", { method: "POST", body: { name: choice.value.name } })
        choice.value = { id: created.id, name: created.name }
        query.value = created.name
      }

      if (payeeChanged || categoryChanged) {
        step = "Could not save the transaction:"
        const edit: TransactionEdit = {}
        if (payeeChanged) edit.payeeId = choice.value?.id ?? null
        if (categoryChanged) edit.categoryId = category.value === "" ? null : Number(category.value)
        await $fetch<Transaction>(`/api/transactions/${original.id}`, { method: "PATCH", body: edit })
        changed = true
      }

      if (applyEverywhere && choice.value?.id) {
        step = changed
          ? "The transaction was saved, but the name was not applied to other transactions:"
          : "Could not apply the name to other transactions:"
        await $fetch<PayeeAlias>(`/api/payees/${choice.value.id}/aliases`, {
          method: "POST",
          body: { pattern: original.description },
        })
        changed = true
      }
    } catch (error) {
      errors.value = [step, ...messagesFrom(error)]
      if (changed) emit("saved")
      return
    } finally {
      saving.value = false
    }

    emit("saved")
    emit("close")
  }

  const summary = computed(
    () => `${formatSignedMoney(props.transaction.amount, props.transaction.currency)} · ${props.transaction.meta}`,
  )
</script>

<template>
  <DDialog heading="Edit transaction" :description="summary" @close="emit('close')">
    <form class="form" novalidate @submit.prevent="save">
      <div class="source">
        <DText as="span" variant="caption" tone="tertiary">Bank description</DText>
        <DText as="span" variant="mono-sm" tone="secondary" class="pattern">
          {{ transaction.description ?? "None" }}
        </DText>
      </div>

      <DPicker
        v-model="query"
        label="Name"
        :options="options"
        :open="lookingUp"
        :create-label="createLabel"
        :clear-label="query ? 'Clear name' : undefined"
        :status="status"
        @pick="pick"
        @create="create"
        @clear="clear"
      />

      <DSelect v-model="category" label="Category" :options="categoryOptions" />

      <DCheckbox
        v-if="canApplyEverywhere"
        v-model="everywhere"
        label="Use this name for every transaction with this description"
        :hint="everywhereHint"
      />

      <div class="footer">
        <div class="errors" role="alert">
          <DText v-for="(error, index) in errors" :key="index" as="p" variant="small" tone="danger">{{ error }}</DText>
        </div>
        <div class="actions">
          <DButton variant="ghost" @click="emit('close')">Cancel</DButton>
          <DButton type="submit" :disabled="saving">{{ saving ? "Saving…" : "Save" }}</DButton>
        </div>
      </div>
    </form>
  </DDialog>
</template>

<style scoped lang="scss">
  .form {
    display: flex;
    flex-direction: column;
    gap: var(--space-8);
  }

  .source {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
  }

  .pattern {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .errors {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);

    &:not(:empty) { margin-bottom: var(--space-6); }
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--space-4);
  }
</style>
