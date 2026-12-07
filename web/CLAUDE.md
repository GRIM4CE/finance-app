# Web app context

Nuxt 4 + Vue 3 frontend for the finance app. Talks to the Rails API through
Nitro server routes in `server/api/` (`runtimeConfig.apiBase`), never directly
from the browser.

## Architecture

Nuxt layers under `layers/`, auto-registered. Horizontal layers are shared by
every feature; vertical layers own one feature end to end.

| Layer | Kind | Owns |
| --- | --- | --- |
| `layers/ui` | horizontal | Design tokens, global styles, type roles, mixins, `D*` components |
| `layers/shared` | horizontal | Auto-imported helpers (`formatMoney`, `formatSignedMoney`, `formatPercent`, `formatDate`, `formatDay`, `formatMonth`, `deltaProps`), money types in `types/`, and server helpers used by more than one feature in `server/utils/` (`rails()`, which every server route uses to call the API and which takes `method` and `body` for writes; `passClientErrors()` and `routeId()` for forwarding routes; `categorySeries()`, the rule for a category's chart colour; stale balances) |
| `layers/overview` | vertical | `/`: a snippet of each other area. What is built and what is waiting on Rails is listed in `docs/plans/overview.md` |
| `layers/portfolio` | vertical | `/portfolio`: net worth and accounts grouped by owner. Its `server/api/portfolio` route shapes Rails' `/accounts` for the page |
| `layers/transactions` | vertical | `/transactions`: one month of entries with account and category filters. Its `server/api/transactions` route groups Rails' `/entries?month=…` by day; the month's totals come from Rails' `/entries/summary`. A row opens `TransactionEditor` to set its pretty name (payee) and category, and optionally an alias for its bank description. `/transactions/payees` lists the pretty names; `/transactions/payees/[id]` shows one name's bank descriptions and aliases |
| `layers/activity` | vertical | Spending at `/activity` and Income at `/activity/income`: totals for a period, by category and by account. A category is drawn in its stored `color_slot`, or in a colour derived from its id when it has none |
| `layers/settings` | vertical | `/settings`: a list of settings pages. `/settings/categories` chooses each category's chart colour from the theme's `--series-*` slots; Rails stores the slot key, never a colour |
| `layers/{planning,stocks}` | vertical | One placeholder page each, at `/<name>` |
| `app/` | host | `app.vue`, layouts, the primary nav list |

Rules:

- A feature layer may use `ui` and `shared`. It must not import from another
  feature layer; lift shared code into a horizontal layer instead.
- `ui` components are presentational: props in, markup out. No fetching, no
  feature types. Prefix `D`.
- New feature = new `layers/<feature>/` with its own `nuxt.config.ts`, `pages/`, `components/`
  and (if it needs the API) `server/api/`. Add its link to the nav in
  `app/layouts/default.vue`.
- **A gap in the Rails API is a blocker, not something to work around.** A
  server route may arrange what Rails returns for one page (grouping, totals,
  labels). It must not make up for what Rails does not do: no fetching a whole
  table to filter, paginate or join it in Nitro, and no re-implementing a model
  rule. When a page needs data the API does not return in the right shape or
  volume, stop, list the API changes needed, and wait. The owner writes the
  Rails side themselves.

## Styling

CSS custom properties for every value, SCSS (`sass-embedded`) for structure,
scoped component styles. No Tailwind, no CSS framework. Everything lives in
`layers/ui/assets/styles/`:

| Folder | Holds |
| --- | --- |
| `tokens/` | `_palette` (the only place a hex is written), `_roles`, `_geometry`, `_motion` |
| `typography/` | All type: `_tokens`, `_roles` (the role map and `type.role()` mixin), `_base` (element defaults and the generated `.t-*` classes) |
| `mixins/` | `_mq` (breakpoints), `_interactive` (shared by buttons and links), `_layout` (measures). Emit no CSS until included |
| `global/` | `_reset` and `_a11y`. Keep this small: anything with a look belongs in a `D*` component |

- Components read **roles** (`--surface`, `--text-secondary`, `--danger`),
  never palette colors, and spacing from `--space-*`.
- Font properties come from a type role: `<DText variant tone>`, a `.t-*`
  class, or `@include type.role(label)`. To add a role, add it to the map in
  `typography/_roles.scss` and to `TextVariant` in `DText.vue`.
- Media queries go through `mq`: `@include mq.up(lg)`, `mq.down(sm)`,
  `mq.coarse-pointer`, `mq.reduced-motion`. Breakpoints are Sass values in
  `mixins/_mq.scss` because custom properties cannot be read inside `@media`.
- `type`, `mq`, `interactive` and `layout` are injected into every
  `<style lang="scss">` block by `additionalData` in `layers/ui/nuxt.config.ts`;
  no `@use` is needed in a component. Use mixins, not `@extend`, which does
  not cross scoped style blocks.
- There is no global `button` style and `a` only inherits. Buttons are
  `<DButton>` (which renders a link when given `to`), text links are `<DLink>`.
- Dark only, so the roles sit on `:root`; there is no `data-theme` switch.
- Figtree and JetBrains Mono load from Google Fonts via a `<link>` set in
  `layers/ui/nuxt.config.ts`.

## Decisions

- The look follows the design system's `ledger` theme, not the old app's
  shipped Tailwind styling, where the two differ (see the table below).
- Page column is the `dense` measure (768px), which is also the old app's
  width.
- Radii are much tighter than the design system's (card and modal 6px,
  panel 5px, field and control 4px, focus 2px); `ledger` read as too bubbly.
  Pills stay fully round.
- There is no typecheck, lint or test tooling in `web/` yet. `npx nuxt build`
  is the only check available.

## PWA

Built with `@vite-pwa/nuxt` (Workbox `generateSW`, `registerType: autoUpdate`),
configured under `pwa` in the root `nuxt.config.ts`. Everything lives in the
host app.

- The manifest is generated from the config and linked by `<NuxtPwaManifest />`
  in `app/app.vue`. Icons are in `public/icons/`.
- The worker precaches static build assets only. Pages and `/api` responses
  carry balances and must never go into Cache Storage, so do not add a
  `runtimeCaching` handler or a `navigateFallback` for them. There is no
  offline page: offline, navigations fail to the browser's own error page.
- `pwa` in `nuxt.config.ts` is typed from `.nuxt/`; run `npx nuxt prepare` if
  the editor reports the key as unknown.
- The worker is off in dev (`devOptions.enabled: false`). Test with
  `npx nuxt build && npx nuxt preview`.

## Design sources

The look is ported from two places. Neither is a dependency — this app owns its
own tokens and components and must not import `@grim4ce/design-system`.

| Source | Path | What it is |
| --- | --- | --- |
| Old finance app | `~/Code/polyrepo/apps/finance` | SvelteKit + Tailwind 4 PWA. The look we are matching. |
| Design system | `~/Code/polyrepo/packages/design-system` | Framework-agnostic custom elements + CSS tokens. Its `ledger` theme is the finance look, re-expressed as roles. |

The old app does **not** consume the design system (its Dockerfile and CI are
only pre-wired for it). Its look is Tailwind utilities over a remapped palette
in `src/app.css`. The design system was derived from it afterwards, so the two
disagree in places — see "Where the two sources disagree". This app follows
the design system side.

Files worth reading in the design system: `tokens/palette.css` (Finance block),
`tokens/themes.css` (`[data-theme="ledger"]`), `tokens/semantic.css` (role
names), `tokens/typography.css`, `tokens/geometry.css`, `tokens/base.css`,
`ui_kits/finance/README.md`.

## Color

Dark only. The neutral is a Yale Blue ramp; the old app remaps Tailwind `slate`
onto it.

| Step | Hex | Old app use (`slate-*`) |
| --- | --- | --- |
| 50 | `#e1eef7` | |
| 100 | `#c3deef` | primary text |
| 200 | `#a4cde7` | hover text |
| 300 | `#68acd7` | accent, focus ring |
| 400 | `#4a9ccf` | secondary text, eyebrows |
| 500 | `#2b74a1` | tertiary text, micro labels |
| 600 | `#235e83` | |
| 700 | `#1b4965` | control borders (brand source color) |
| 800 | `#153a51` | card borders, dividers |
| 900 | `#102b3c` | card surface |
| 950 | `#0b1d28` | page ground, `theme-color` |

Status colors carry direction, never decoration:

| Meaning | Name | Hex | Old app Tailwind family |
| --- | --- | --- | --- |
| Income, gain | Tea Green (s20) | `#83dc95` | `emerald` |
| Caution, over-trend | Light Caramel | `#f0b67f` | `amber` |
| Loss, liability, destructive | Vibrant Coral | `#fe5f55` | `red` |
| Generated commentary | Info violet | `#8b8bd6` | `indigo` |

Sand Dune `#d6d1b1` and Beige `#eef5db` exist for the pie chart only. The full
50–950 ramps for red, emerald and amber are in the old app's `src/app.css`.

Role names used by the design system's `ledger` theme (components read roles,
never raw palette colors):

- Ground: `--ground` 950, `--surface` 900, `--surface-hover` 800, `--well` 950
- Text: `--text-primary` 100, `--text-secondary` 300, `--text-tertiary` 500
- Accent: `--accent` 300, `--accent-press` 200, `--on-accent` 950
- Lines: `--hairline` `rgba(21,58,81,.9)`, `--line-outline` 700, `--line-field` 700
- Status: `--success`, `--warning`, `--danger`, `--info`, each with a `-fill`
  wash at 10–12% alpha
- Misc: `--hover-wash` `rgba(195,222,239,.06)`, `--scrim` `rgb(11 29 40 / .7)`

## Typography

- Money is always tabular (`font-variant-numeric: tabular-nums`). Amounts are
  integer minor units plus a currency code; never floats.
- Eyebrows are the scan layer: uppercase, tracked, small, secondary colour.
- Old app scale (Tailwind): page title `text-3xl font-semibold` (30px/600),
  body 16px, secondary `text-sm` (14px), meta `text-xs` (12px), micro labels
  `text-[11px] uppercase tracking-wide`.
- Design system scale: title 30px, heading 20px, body 16px, small 13px,
  caption 12.5px, micro 11.5px; leadings 1 / 1.2 / 1.4 / 1.5; eyebrow tracking
  0.1em.
- Inputs must compute to ≥16px on coarse pointers or iOS Safari zooms.

## Geometry and layout

- Flat. Separation is a 1px border, not a shadow.
- Single centred column: old app `max-w-3xl` (768px), 16px page inset, 24px
  top, all padded with `env(safe-area-inset-*)` for PWA standalone.
- Spacing is a 4px rhythm; sections stack at 24px, card contents at 12–16px.
- Old app card: `rounded-lg border border-slate-800 bg-slate-900 p-5`
  (8px radius, 20px padding). List card: same shell with `divide-y` rows at
  `p-4`. Empty state: dashed border, centred `text-sm` secondary text, `p-8`.
- Status card: matching border + wash, e.g. `border-amber-900 bg-amber-950/30`.
- Primary nav: text links right-aligned at top, `aria-current="page"` gets
  primary text + medium weight. Section sub-nav is a fixed bottom bar of pill
  links; the current pill inverts (light fill, dark text).

## Where the two sources disagree

| | Old app (what shipped) | Design system `ledger` |
| --- | --- | --- |
| Body font | Tailwind default system sans | Figtree (Google Fonts) |
| Numbers | system sans + `tabular-nums` | JetBrains Mono + `tabular-nums` |
| Heading weight | 600 | 900 |
| Card radius | 8px | 22px |
| Buttons / small controls | 4px rectangles | pills (999px) |
| Secondary text | yale-400 | yale-300 |
| Content width | 768px | 480px column / 768px dense |
| Page inset | 16px | 26px (16px ≤480px) |

## Reference markup: an account row in the old app

From `src/routes/accounts/archived/+page.svelte` — name (medium, truncates)
over a meta line `kind · institution`, balance right-aligned and semibold,
coral when a liability or negative, with a `text-xs` tertiary "as of" line
beneath.
