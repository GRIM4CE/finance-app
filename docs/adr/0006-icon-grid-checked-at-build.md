# 0006. Icons are inlined and their grid is checked at build

Date: 2026-12-07 (recorded from code comments; the decision predates this file)
Status: Accepted

## Context

Icons are `.svg` files imported with `?raw` and inlined as markup by `DIcon`,
so they take `currentColor` and need no request. An inlined icon drawn on a
grid other than 24x24 renders at the wrong scale and nothing reports it.

## Decision

One `.svg` per icon in `web/layers/ui/icons/`, drawn on a 24x24 grid and
coloured with `currentColor`. A Vite plugin (`ui-icon-grid`) loads each one
and fails the build if its `viewBox` is not `"0 0 24 24"`.

## Consequences

- An icon from another set has to be redrawn or rescaled to 24x24 before it
  will build.
- A new icon is added to the `icons` map in `icons/index.ts`; `IconName` is
  derived from that map.

## Where

- `web/layers/ui/nuxt.config.ts` (`iconGrid`)
- `web/layers/ui/icons/index.ts`
