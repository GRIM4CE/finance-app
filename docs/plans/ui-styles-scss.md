# Plan: UI styles on SCSS, thin globals

**What we will do:**
- Add `sass-embedded` (dev dependency) and replace `layers/ui/assets/css/` with `layers/ui/assets/styles/`: `index.scss`, `tokens/` (palette, roles, geometry, motion — still CSS custom properties), `typography/`, `mixins/`, `global/`. Delete `base.css` and `type.css`.
- Typography in one folder: `typography/_tokens.scss` (today's token file), `_roles.scss` (one Sass map of the 16 type roles plus a `type.role($name)` mixin), `_base.scss` (body font, `h1–h6`, `p`, and the `.t-*` classes generated from the map). `DTopBar`'s hand-written link font becomes `@include type.role(body-strong)`.
- Mixins that emit no CSS: `_mq.scss` (`up(lg)`, `down(sm)`, `coarse-pointer`, `reduced-motion` from one breakpoint map), `_interactive.scss` (`control-reset`, `focus-ring`, `link-colors` — the space shared by button and link), `_layout.scss` (`measure`, replacing the `.measure-*` block duplicated in `DPage` and `DTopBar`). Injected into every SFC by `vite.css.preprocessorOptions.scss.additionalData` in `layers/ui/nuxt.config.ts`.
- Global shrinks to `global/_reset.scss` (box-sizing, body ground and colour, `img`, `a { color: inherit }`, selection) and `_a11y.scss` (focus ring, `.sr-only`, reduced motion, iOS input floor). The `button` reset and accent link colour leave global for new `DButton.vue` and `DLink.vue`, built on `_interactive`.
- Switch the eight `D*` components and `AccountsList.vue` to `<style scoped lang="scss">`; update the Styling section of `web/CLAUDE.md`.

**Out of scope:** Visual changes, new tokens, light theme, moving hex values out of `palette`, the hard-coded `theme-color` in config.

**Risks:** `additionalData` is also prepended to the partials it imports, so it must skip `assets/styles/` or the build loops.

**What we gain:** One source for type roles, named breakpoints usable in any component, and a global sheet small enough to read in one screen.

**Open questions / assumptions:** `DButton` has no consumer yet — assumed `primary` and `ghost` pill variants per the `ledger` theme, rendering `NuxtLink` when given `to`; mixins only, no `@extend` (it does not cross scoped SFC boundaries); no project-conventions skill found.

**Rejected alternative:** Native CSS nesting plus Lightning CSS custom media — no new dependency, but no mixins, so type roles and measures stay duplicated.

**Done when:**
- [ ] `base.css` and `type.css` are gone; no `font-*`, `line-height` or `@media` is written outside `typography/` and `mixins/`
- [ ] No bare `button` rule or accent `a` rule remains in global styles
- [ ] `npx nuxt build` passes
- [ ] Accounts page looks the same before and after (side-by-side screenshots at 340px, 768px, 1200px)
