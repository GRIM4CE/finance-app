# 0007. The service worker precaches static assets only

Date: 2026-12-07 (recorded from code comments; the decision predates this file)
Status: Accepted

## Context

The app is a PWA (`@vite-pwa/nuxt`, Workbox `generateSW`). Pages are
server-rendered and, like the `/api` responses, carry account balances. Cache
Storage is readable by anything running on the origin and outlives a session.

## Decision

- `globPatterns` lists static build assets only (`js, css, ico, png, svg,
  woff2`). Pages and `/api` responses must never be written to Cache Storage:
  no `runtimeCaching` handler for them.
- `navigateFallback` is `null`. Pages are server-rendered, so there is no app
  shell to fall back to.

## Consequences

- There is no offline page. Offline, a navigation fails to the browser's own
  error page.
- The same rule is stated in `web/CLAUDE.md` under "PWA".

## Where

- `web/nuxt.config.ts` (`pwa.generateSW`)
