# Agent guide: HoneyBee Designs

Agent sessions follow the
[Denkore agent standard](https://github.com/denkoregroup/denkore-orchestrator/blob/main/docs/agents/STANDARD.md).
This file adds what's specific to this repo. Read `AGENTS.md` and the README first.

## Project

- Headless Shopify + Next.js 16 store for client Sarah (sublimation merch). Checkout is
  Shopify-hosted.
- Stack: React 19, TypeScript, Tailwind v4, pnpm, Vitest, Playwright (browser tests), Sentry (errors
  only). Node 24.x, pinned in `package.json` and `.nvmrc` (CI reads `.nvmrc`).
- Vercel: project `honeybees` in the `denkoregroup` team (moved from `davids-projects` in Dec 2026).
- Go-live: the site is live on `honeybeedesigns.shop`; David says that was done on Dec 8, 2026 (told to
  an agent on Dec 31). Some cutover issues are still open (see `docs/LAUNCH_CUTOVER.md`), so treat the
  remaining checklist items as live-site follow-ups, not a pre-launch gate.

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

## Queue snapshot (Dec 31, 2026; check GitHub before acting)

Main is `bc54523` (merge of #98, at David's request on Dec 31). Open PRs when written: #99, #101 and #102, all drafts. The roadmap, #76, sets the order.

**Live status (read-only check, Dec 31):** production was on main `b2d8b1d` when checked, before #98 merged, and the last five production deploys had succeeded. `honeybeedesigns.shop` is attached to the Vercel project and Vercel reports its DNS as correctly configured, with `www` redirecting to it. In Shopify, `checkout.honeybeedesigns.shop` is the connected primary domain and the root and `www` domains show as disconnected. So the new site appears to be on the real domain already; see the status section in `docs/LAUNCH_CUTOVER.md`. Not verified: that the pages load from outside Vercel.

**Agent lane, in order:**

1. Nothing launch-side waits on an agent right now (this refresh is docs only).
2. Nothing else launch-side waits on an agent: #29 (#90) and the "send" copy update (#91) are done.
3. Further copy changes wait on Sarah's answers (#74): brand rose, color list, size charts.
4. After launch only: #70, #23, #33, #12 (all *refine first*), #13 (blocked).

**Done since Dec 2:** docs refresh (#86), centered desktop category row (#88, for #87), end-to-end
browser tests with made-up data (#90, for #29), "send" instead of "upload" for customer designs
(#91), Vercel team docs (#93), Sentry error tracking, errors only (#94), the bee favicon (#95),
Sentry's extra `/sentry-tunnel` route switched off (#96), Node pinned to 24.x (#97, merged by David on
Dec 25), docs refresh (#100), Vercel Web Analytics, page views only (#98, merged Dec 31; counting
starts on the next production deploy).

**Open PRs (drafts):** #99 proposes wording for a notice that the shop counts page views (see #98;
whether a notice is needed is still open), docs only, and waits on David. #102 is this refresh.
#101 adds product search (#70, an After-launch item); David decides whether to merge now or wait for
a bigger catalog (about 12 products now).

**Open issues whose PRs merged (David closes):** #87 (all done in #88). #29 (tests built in #90;
what's left is the CI build step still using the real store secrets, which David decides). #22 (the
tracker is Sentry: #94 and #96; no tracing or replay, no sample rate set in code, so every error is
sent; not yet confirmed that an event arrives from production, and contact-form errors and Next's
background refresh failures aren't sent). #36 (all code items are on main; only deleting merged and
stray branches remains, David). #41 is likely closable once a preview shows product photos;
`next.config.ts` already allows `cdn.shopify.com`. #74 stays open (see below).

**Waiting on David:** pick the #99 notice wording, or none; check a preview of main (hero
and product photos, centered categories, tab icon); after the next production deploy, trigger one
error and look for it in Sentry; the rest of the launch cutover in `docs/LAUNCH_CUTOVER.md` (the domain
switch looks done, see its status section; still open: #44, #46, #59 and ticking off #17, #18, #43;
`SHOPIFY_STOREFRONT_API_URL` is not in the `honeybees` Vercel project, the other project isn't checked);
set up Google Search Console for `honeybeedesigns.shop`; Resend sending-domain verification for the contact form (#59); Shopify admin cleanup and the
Refund and Shipping policies in Sarah's wording; #36 branch deletion.

**Waiting on the client (#74):** brand rose colour, color list and size charts (hero photos are still
listed on the issue). Returns, turnaround, reply time, hours and social links already match David's
Dec 6 answers on main.

This repo is public: keep this file free of tokens, store credentials, customer data and anything
the client wouldn't want published.
