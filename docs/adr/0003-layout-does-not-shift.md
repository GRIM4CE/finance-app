# 0003. Layout does not shift when data or state changes

Date: 2026-12-07 (recorded from code comments; the decisions predate this file)
Status: Accepted

## Context

The pages are stepped through: month to month, spending to income, one
currency beside another. If a card grows by a line when a comparison appears,
or a nav label widens when it becomes current, the controls move under the
pointer and figures stop lining up.

## Decision

Reserve the space rather than let content decide it. Each of these looks like
dead markup or an arbitrary size and is neither:

| Where | What is reserved | Why |
| --- | --- | --- |
| `ActivityBreakdown.vue` | The "Change vs …" caption is always rendered, as a non-breaking space when there is nothing to compare with | The heading keeps its height |
| `ActivitySummary.vue` | The `.compare` line is always rendered | The card keeps its height with or without a comparison |
| `ActivityChart.vue` `.legend` | `min-height: 11.75rem`, six rows | Six is the most there can be (five named slices and "Other"), so the card keeps its height when a period has fewer |
| `DRow.vue` `.columns .figures` | `min-width: 7.75rem` | Wide enough for a seven-figure amount, so the cells beside it line up from row to row |
| `PortfolioSummary.vue` `.sides` | Labels in one column, figures in another; `dd` has `min-width: 7.75rem` | Both currencies line up and their labels share one edge |
| `DDelta.vue` `stacked` | A fixed width | A list of them forms a column |
| `DTopBar.vue` `.label` | The label takes the width of its bold form | Making a link current moves nothing |
| `DTitleMenu.vue` | The list floats over the page | Opening it and changing page move nothing |

## Consequences

- Removing an "empty" element or a `min-*` from the list above reintroduces a
  shift. Check by stepping between a period with a comparison and one without.
- The six-row legend height depends on `NAMED_SLICES` in `buildActivity.ts`;
  change them together.

## Where

The files in the table, under `web/layers/activity/components/`,
`web/layers/portfolio/components/` and `web/layers/ui/components/`.
