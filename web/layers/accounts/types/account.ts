export type AccountKind =
  | "checking" | "savings" | "credit_card" | "brokerage"
  | "retirement" | "hsa" | "mortgage" | "property"

export type Account = {
  id: number
  name: string
  kind: AccountKind
  institution: string | null
  currency: string
  current_balance: number
}
