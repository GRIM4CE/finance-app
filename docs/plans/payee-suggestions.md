# Idea: suggested pretty names

**Status:** an idea recorded on 2026-12-07, not a plan. Nothing here is decided or approved. Plan it properly once `transaction-editing.md` is done.

**The problem:** some transactions recur but never share an exact description, so an alias cannot name them. Example: `Check Paid #143` for $320 every other week is the cleaner. The check number changes each time, and a rule that names every check, or every $320 check, would be wrong.

**The idea:** when the edit panel opens a transaction with no pretty name, show one or two suggested names as buttons above the picker. One tap fills the picker; the owner still presses Save. A suggestion never renames anything by itself.

**Where a suggestion could come from:** earlier transactions that already have a pretty name and look like this one:
- same account
- same amount
- same description once the digits are removed (`Check Paid #`)

Rank by how often and how recently each name was used for that match.

**What it would need:**
- Rails: a new read such as `GET /entries/:id/payee_suggestions`. The matching has to run in the database, so this is an API change the owner writes.
- Nuxt: the edit panel (`web/layers/transactions/components/TransactionEditor.vue`) shows the suggestions.

**Open questions:**
- Which of the three signals are required and which only raise the rank?
- Should a suggestion also appear for a transaction that already has a name?
- `transaction-editing.md` lists "fuzzy matching of messy names" as out of scope. This suggests and never renames, so it is treated here as a separate feature.
