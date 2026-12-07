# 0002. A category's chart colour follows its id

Date: 2026-12-07 (recorded from code comments; the decision predates this file)
Status: Accepted

## Context

The Activity pages draw categories in a donut and in a list of bars, for
spending and for income, across periods that can be stepped through. The
obvious way to colour a chart is by rank: largest slice first colour, next
slice second. Then a category changes colour whenever its rank changes, which
happens between any two periods.

## Decision

A category takes the series `((id - 1) % SERIES_COUNT) + 1`. Its colour depends
on its id and nothing else, so it is the same in every period, on both pages
and in every view.

- `SERIES_COUNT` (21) in `buildActivity.ts` must equal the number of
  `--series-N` roles in `_roles.scss`. Nothing checks this; change both together.
- The 21 come from seven chart hues in three steps (base, light, deep) in
  `_palette.scss`. The base steps are the most distinct. The light and deep
  steps of neighbouring hues are close, which is why a chart always names its
  parts as well: `DDonut` must be given a legend, since the ring alone carries
  no names.
- Two series are not numbers: `none` for entries with no category and `other`
  for the small parts a chart folds together.
- `series` is set on category rows only; account rows have none.

## Consequences

- Two categories can share a colour once there are more than 21, or when ids
  collide modulo 21. The legend is what keeps them apart.
- Adding a hue means adding its three steps to the palette, three roles, and
  raising `SERIES_COUNT`.

## Where

- `web/layers/activity/server/utils/buildActivity.ts` (`SERIES_COUNT`, `seriesFor`)
- `web/layers/activity/types/activity.ts` (`Series`)
- `web/layers/ui/assets/styles/tokens/_roles.scss` (`--series-*`)
- `web/layers/ui/assets/styles/tokens/_palette.scss` (`--color-chart-*`)
- `web/layers/ui/components/DDonut.vue`
