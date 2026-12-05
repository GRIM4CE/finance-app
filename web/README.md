# Finance web

Nuxt 4 frontend for the finance app. Run it with Docker from the repo root (see the root README), or locally:

```bash
npm install
NUXT_API_BASE=http://localhost:3001 npm run dev
```

## Structure

| Path | What it is |
|---|---|
| `app/` | Host app: `app.vue`, layouts, primary nav |
| `layers/ui/` | Design tokens, base styles and `Ui*` components |
| `layers/shared/` | Shared helpers |
| `layers/accounts/` | Accounts feature: page, components, API route |

Each feature gets its own layer; `ui` and `shared` are used by all of them. See `CLAUDE.md` for the design tokens and conventions.
