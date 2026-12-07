# Architecture decision records

One file per decision, numbered in the order they were written, in the short
Context / Decision / Consequences form. Each names the code it governs under
**Where**, so a decision can be found from the code side by searching for the
file name.

A decision that no longer holds is not edited away: add a new record and mark
the old one `Superseded by NNNN`.

Code in this repository carries no explanatory comments (see
`.claude/skills/delete-comment/SKILL.md`). A reason that used to live in a
comment lives here.

| No. | Decision |
| --- | --- |
| [0001](0001-amounts-fractions-and-dates.md) | Amounts are integer minor units, fractions are 0 to 1, dates are read as UTC |
| [0002](0002-category-colour-follows-id.md) | A category's chart colour follows its id |
| [0003](0003-layout-does-not-shift.md) | Layout does not shift when data or state changes |
| [0004](0004-rails-decides-nitro-arranges.md) | Rails decides what counts; Nitro routes only arrange |
| [0005](0005-style-system-single-sources.md) | Each style value has one home, and the CSS traps that follow |
| [0006](0006-icon-grid-checked-at-build.md) | Icons are inlined and their grid is checked at build |
| [0007](0007-pwa-precaches-static-assets-only.md) | The service worker precaches static assets only |
| [0008](0008-root-gemfile-for-editor-tooling.md) | A root Gemfile exists for editor tooling |
| [0009](0009-demo-seeds.md) | Demo seeds are re-runnable and exercise the ledger's rules |
