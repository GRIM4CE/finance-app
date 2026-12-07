# 0005. Each style value has one home, and the CSS traps that follow

Date: 2026-12-07 (recorded from code comments; the decisions predate this file)
Status: Accepted

## Context

The styling rules are in `web/CLAUDE.md` under "Styling". This record keeps the
reasons that sat as comments in the stylesheets and components, and the places
where a line of CSS exists to defuse a trap.

## Decision

**One home per kind of value.**

| Value | Its only home | Note |
| --- | --- | --- |
| Hex colours | `tokens/_palette.scss` | Everything else reads a role. Yale Blue is the neutral; the source colour sits at 700 |
| Roles | `tokens/_roles.scss` | What components reference; never a palette colour. Status carries direction: green is income and gain, caramel is caution, coral is loss and liability, violet is generated commentary |
| Breakpoints | `mixins/_mq.scss` | Sass values, because custom properties cannot be read inside `@media` |
| Font properties | `typography/_roles.scss` | Components include a role or use its `.t-<role>` class; `TextVariant` in `DText.vue` lists the same names |
| Font families | `typography/_tokens.scss` | Figtree for everything readable; JetBrains Mono for figures and metadata, never body copy |
| Geometry | `tokens/_geometry.scss` | Flat: separation is a hairline, not a shadow |

The mixins (`type`, `mq`, `interactive`, `layout`) are injected into every
component style block by `additionalData` in `layers/ui/nuxt.config.ts`,
namespaced. They emit no CSS until included. The global sheet imports what it
needs itself. `_reset.scss` gives `a` and `button` no look: that comes from
`DLink` and `DButton`.

**Traps.** Each line below looks removable and is not.

- *iOS zoom.* iOS Safari zooms the viewport when a focused control computes
  under 16px. `--text-body: 16px` is therefore also the floor for inputs,
  applied on coarse pointers in `typography/_base.scss`. `DSelect.vue` repeats
  `font-size: var(--text-body)` on coarse pointers because its type role's
  size would otherwise undo that floor.
- *`overflow: clip` on `DCard` `.flush`.* `clip` rounds the rows' corners
  without making the card a scroll container. `hidden` would make it one and
  stop a sticky group heading in `DListGroup` from following the page. The
  flush card also gives up its padding and hairlines because rows carry their
  own.
- *`.stepper .step` padding in `DStepper`.* An icon alone needs even padding,
  not a text button's wide sides. The parent class is there for specificity:
  it outranks `DButton`'s own padding whichever stylesheet loads last.
- *`border-radius` on `DButton:focus-visible`.* The global focus ring squares
  its corners; a pill keeps its own.
- *The bar in `DRow`.* The row's text already gives the figure, so the bar is
  decoration and is hidden from assistive tech.
- *`rotate(-90deg)` on the `DDonut` ring.* An SVG circle starts at three
  o'clock; the rotation starts it at twelve and runs clockwise. `pathLength`
  is 100, so a fraction maps straight onto the stroke.

## Consequences

- A hex, a breakpoint or a font size written anywhere else is a defect.
- "Simplifying" any of the traps needs a check on an iPhone, a sticky list,
  and with a keyboard.

## Where

- `web/layers/ui/assets/styles/` (all of it)
- `web/layers/ui/nuxt.config.ts` (`mixins`, `additionalData`)
- `web/layers/ui/components/DCard.vue`, `DSelect.vue`, `DStepper.vue`,
  `DButton.vue`, `DRow.vue`, `DDonut.vue`, `DListGroup.vue`
