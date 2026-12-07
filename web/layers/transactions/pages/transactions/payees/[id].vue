<script setup lang="ts">
  import type { PayeeAlias } from "../../../types/transactions"

  const route = useRoute()
  const id = computed(() => String(route.params.id))

  const { data: payee, error, refresh } = await usePayee(id)

  const missing = computed(() => error.value?.statusCode === 404)
  if (import.meta.server && missing.value) {
    const event = useRequestEvent()
    if (event) setResponseStatus(event, 404)
  }

  const countLabel = (count: number) => `${count.toLocaleString("en-US")} ${count === 1 ? "transaction" : "transactions"}`

  const removing = ref<number | null>(null)
  const announcement = ref("")
  const failure = ref("")
  const aliasesHeading = ref<{ $el: HTMLElement } | null>(null)

  async function remove(alias: PayeeAlias) {
    if (removing.value !== null) return
    removing.value = alias.id
    failure.value = ""
    announcement.value = ""
    try {
      await $fetch(`/api/payees/${id.value}/aliases/${alias.id}`, { method: "DELETE" })
      await refresh()
      announcement.value = `Removed the alias “${alias.pattern}”.`
      await nextTick()
      aliasesHeading.value?.$el.focus()
    } catch {
      failure.value = `Could not remove the alias “${alias.pattern}”. Try again.`
    } finally {
      removing.value = null
    }
  }

  useHead({ title: () => payee.value?.name ?? (missing.value ? "Name not found" : "Name") })
</script>

<template>
  <DStack :gap="10">
    <DStack as="header" :gap="2">
      <DText as="p" variant="small"><DLink to="/transactions/payees">Names</DLink></DText>
      <DText as="h1" variant="h1">{{ payee?.name ?? (missing ? "Name not found" : "Name") }}</DText>
    </DStack>

    <DEmpty
      v-if="missing"
      heading="There is no name with this id"
      description="It may have been deleted. Pick one from the list of names."
    />
    <DCard v-else-if="error" tone="danger" heading="Could not load this name" :description="error.message" />
    <template v-else-if="payee">
      <DStack as="section" :gap="3" aria-labelledby="descriptions-heading">
        <DText id="descriptions-heading" as="h2" variant="eyebrow" tone="secondary" class="heading">
          Bank descriptions
        </DText>
        <DEmpty
          v-if="payee.descriptions.length === 0"
          heading="No bank descriptions"
          description="No transaction with a bank description has this name."
        />
        <DCard v-else flush>
          <DList>
            <DRow
              v-for="row in payee.descriptions"
              :key="row.description"
              :heading="row.description"
              :value="countLabel(row.count)"
              compact
            />
          </DList>
        </DCard>
      </DStack>

      <DStack as="section" :gap="3" aria-labelledby="aliases-heading">
        <DText
          id="aliases-heading"
          ref="aliasesHeading"
          as="h2"
          variant="eyebrow"
          tone="secondary"
          class="heading"
          tabindex="-1"
        >
          Aliases
        </DText>
        <DText as="p" variant="small" tone="tertiary" class="heading">
          Each alias gave this name to every transaction with exactly that description when it was added. Removing one
          leaves those transactions named.
        </DText>
        <div class="sr-only" role="status">{{ announcement }}</div>
        <DText v-if="failure" as="p" variant="small" tone="danger" role="alert" class="heading">{{ failure }}</DText>
        <DEmpty
          v-if="payee.aliases.length === 0"
          heading="No aliases"
          description="Add one from a transaction: choose this name and tick “Use this name for every transaction with this description”."
        />
        <DCard v-else flush>
          <DList>
            <DRow v-for="alias in payee.aliases" :key="alias.id" :heading="alias.pattern" compact>
              <template #cells>
                <DButton
                  variant="ghost"
                  :disabled="removing !== null"
                  :aria-label="`Remove the alias “${alias.pattern}”`"
                  @click="remove(alias)"
                >
                  {{ removing === alias.id ? "Removing…" : "Remove" }}
                </DButton>
              </template>
            </DRow>
          </DList>
        </DCard>
      </DStack>
    </template>
  </DStack>
</template>

<style scoped lang="scss">
  .heading { padding-inline: var(--space-1); }
</style>
