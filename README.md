# Finance App

A personal finance tracker: accounts, transactions, balance history and reconciliation.

Built with a Rails API, a Nuxt frontend and PostgreSQL.

## Structure

| Path | What it is |
|---|---|
| `api/` | Rails API-only app |
| `web/` | Nuxt app (Vue, TypeScript) |
| `docker-compose.yml` | Runs Postgres, the API and the web app together |

## Running locally

You need Docker.

```bash
docker compose up -d --build
docker compose exec api bin/rails db:setup
```

- Web app: http://localhost:3000
- API: http://localhost:3001

The first build takes a few minutes. `db:setup` creates the database, loads the schema and seeds it.

## Seed data

The seeds load made-up demo data from `api/db/seeds/demo/`: two users, a set of accounts, categories, payees and six months of transactions.

To start again from an empty database:

```bash
docker compose exec api bin/rails db:seed:replant
```

If a folder `api/db/seeds/private/` exists, its data is loaded in place of the demo set. That folder is ignored by git and is where real data lives. Set `SEED_SET=demo` to force the demo set.

## Data model

- **Accounts** have a kind (checking, savings, credit card, brokerage, retirement, HSA, mortgage, property) and one or more owners.
- **Entries** are transactions. Amounts are signed integer cents: negative is money out, positive is money in.
- **Categories** are spending, income or transfer, which decides the totals an entry counts towards.
- **Payees** give transactions a readable name, matched from the bank's raw description through aliases.
- **Balances** are dated snapshots of an account's value. The current balance is the latest snapshot plus later entries, and each snapshot can be checked against the entries since the previous one.
- **Imports** record each upload, so the same file can't be loaded twice.

## Status

Work in progress. The data model and seeds are in place. File upload and the frontend are being built.