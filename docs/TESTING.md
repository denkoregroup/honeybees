# Testing

`pnpm test` runs the unit tests; [ARCHITECTURE.md](ARCHITECTURE.md#tests) says what they cover. This page is about the browser tests.

## Browser tests

```bash
pnpm exec playwright install chromium   # first time, and after a Playwright upgrade
pnpm e2e
pnpm exec playwright show-report        # after a failure
```

They run in Chromium, at a desktop and a phone size, against a `next dev` they start on port 3100. Stop your own `pnpm dev` first: Next allows one dev server per folder. No store or secrets are needed, and the fake settings in `playwright.config.ts` override `.env.local`. CI runs them in the `e2e` job and keeps the report when they fail.

- **Fake Shopify:** the server's Storefront requests are answered from `e2e/fixtures/` (made-up products, one in-memory cart per test) through Next's experimental test proxy. The proxy is on only under `next dev` with `E2E_TEST_PROXY=1`.
- **Nothing else gets through:** an unknown Storefront operation, or any other request the fixtures don't expect, fails the test, even if the page copes with it. A new query needs an entry in `e2e/fixtures/storefront.ts`.
- **Sentry is off:** `playwright.config.ts` sets `NEXT_PUBLIC_E2E`, which keeps Sentry from starting (`lib/sentry-options.ts`; `next dev` never starts it either). Otherwise the fake outage test would report to the real project, and the browser's report would fail the test as an unexpected request.
- **Analytics is off too:** the same `NEXT_PUBLIC_E2E` makes `SiteAnalytics` render nothing. Under `next dev`, Vercel's script loads from `va.vercel-scripts.com`, which the tests would reject.
- **If a Next upgrade breaks the proxy:** the agreed fallback is a small local server standing in for Shopify (issue #29).

**Not covered:** the production build (including how it hides error details), whether queries and fixtures match Shopify's real schema, real checkout, real email, image optimization, other browsers, visual or accessibility checks.
