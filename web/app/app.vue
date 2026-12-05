<script setup lang="ts">
  type Account = {
    id: number
    name: string
    kind: string
    institution: string | null
    currency: string
    current_balance: number
  }

  const { data: accounts, error } = await useFetch<Account[]>("/api/accounts")

  function money(cents: number, currency: string) {
    return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100)
  }
</script>

<template>
  <main>
    <h1>Accounts</h1>

    <p v-if="error">Could not load accounts: {{ error.message }}</p>

    <table v-else>
      <thead>
        <tr>
          <th>Account</th>
          <th>Institution</th>
          <th>Kind</th>
          <th>Balance</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="account in accounts" :key="account.id">
          <td>{{ account.name }}</td>
          <td>{{ account.institution }}</td>
          <td>{{ account.kind }}</td>
          <td>{{ money(account.current_balance, account.currency) }}</td>
        </tr>
      </tbody>
    </table>
  </main>
</template>