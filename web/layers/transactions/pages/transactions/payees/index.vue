<script setup lang="ts">
  const { data: payees, error } = await usePayees()

  const countLabel = (count: number) => `${count.toLocaleString("en-US")} ${count === 1 ? "transaction" : "transactions"}`

  useHead({ title: "Names" })
</script>

<template>
  <DStack :gap="10">
    <DStack as="header" :gap="2">
      <DText as="p" variant="small"><DLink to="/transactions">Transactions</DLink></DText>
      <DText as="h1" variant="h1">Names</DText>
      <DText as="p" variant="body" tone="secondary">
        The names transactions show. Open one to see the bank descriptions it covers.
      </DText>
    </DStack>

    <DCard v-if="error" tone="danger" heading="Could not load names" :description="error.message" />
    <template v-else-if="payees">
      <DEmpty v-if="payees.length === 0" heading="No names yet" description="Name a transaction to start the list." />
      <DCard v-else flush>
        <DList>
          <DRow
            v-for="payee in payees"
            :key="payee.id"
            :heading="payee.name"
            :value="countLabel(payee.count)"
            :to="`/transactions/payees/${payee.id}`"
            compact
          />
        </DList>
      </DCard>
    </template>
  </DStack>
</template>
