# Agent guide: HoneyBee Designs

Agent sessions follow the
[Denkore agent standard](https://github.com/denkoregroup/denkore-orchestrator/blob/main/docs/agents/STANDARD.md).
This file adds what's specific to this repo. Read `AGENTS.md` and the README first.

## Project

- Headless Shopify + Next.js 16 store for client Sarah (sublimation merch). Checkout is
  Shopify-hosted.
- Stack: React 19, TypeScript, Tailwind v4, pnpm, Vitest.
- Vercel: project `honeybees` in the `denkoregroup` team (moved from `davids-projects` in Dec 2026).
- Go-live target: about **Dec 8, 2026**. David's target; the client has no hard date.

## Commands

| Check | Command | In the sandbox? |
| --- | --- | --- |
| Install | `pnpm install` | yes |
| Lint | `pnpm lint` | yes |
| Tests | `pnpm test` | yes |
| Types | `pnpm exec tsc --noEmit` | yes |
| E2E | `pnpm e2e` | yes, with the preinstalled Chromium (never run `playwright install` there); see `docs/TESTING.md` |
| Build | `pnpm build` | **no**: `next/font/google` can't reach Google Fonts. CI (`.github/workflows/ci.yml`) and Vercel previews build it. Say so in every PR. |

## Live systems and approval

- **Shopify admin:** read queries are fine for checking facts. Ask David before any change
  (products, handles, collections, policies, redirects).
- **Vercel settings and env vars, DNS:** ask before any change.
- Never put the Storefront token, store credentials or signed URLs in code, logs, issues or PRs.

## Known traps

- **Two Vercel statuses named "Vercel – honeybees."** Ours links to team `denkoregroup` (statuses
  from before the Dec 2026 move say `davids-projects`); the other belongs to a second team's
  project (`honeybeedesigns`), fails on every PR and can't be read. Filter statuses by
  `target_url` containing `denkoregroup`.
- The footer fetches Shopify policies, so the root layout is async. Tests that render it
  synchronously break.
- Cache tags are percent-encoded in `lib/storefront/cache.ts` because product handles can contain
  emoji and tags travel in a header.
- The home page collection tiles are live data, so the home page fails if Shopify is down. Decide
  the failure behavior in #24.

## Queue snapshot (Dec 2, 2026; check GitHub before acting)

Main was `38e26d6` (merge of #83) with no open PRs. The roadmap, #76, sets the order.

**Agent lane, in order:**

1. This docs refresh (#85).
2. #29 End-to-end tests for pages and cart. *Refine first*: comment a plan on the issue, no code.
3. Copy update after Sarah answers #74 (one small PR).
4. After launch only: #70, #23, #33, #12 (all *refine first*), #13 (blocked).

**Done since Nov 24:** launch readiness (#67, #68, #69, #71, #72, #73), FAQ (#75), housekeeping
(#77), Shopify failure logging and the integration-lessons log (#78), contact address and sender
(#82), unconfirmed claims removed and hero photos live (#83), launch runbook `LAUNCH_CUTOVER.md`
(#84).

**Open issues whose PRs merged (David closes):** #79 and #80 (all items done), #81 (code done;
waits on verifying `honeybeedesigns.shop` in Resend). #41 is likely closable once a preview shows
product photos; `next.config.ts` already allows `cdn.shopify.com`.

**Waiting on David:** check the new hero and product photos on a preview of main; verify the
domain in Resend; launch cutover following `docs/LAUNCH_CUTOVER.md` (#17, #18, #43, #44, #46, #59,
and removing `SHOPIFY_STOREFRONT_API_URL` from both Vercel projects; DNS can take up to 48 hours,
so start well before Dec 8); Shopify admin cleanup and policies; #22 (choose an error tracker and
sampling rule); #36 leftovers (delete merged and stray branches).

**Waiting on the client (#74):** contact email, returns wording, turnaround, reply time, hours,
social links, brand rose colour, design uploads, hero photos, color list and size charts. The code
already follows her own copy where it exists.

This repo is public: keep this file free of tokens, store credentials, customer data and anything
the client wouldn't want published.
