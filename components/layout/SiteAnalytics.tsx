import { Analytics } from "@vercel/analytics/next"

/**
 * Vercel Web Analytics: page views for the shop owner, shown in the Vercel dashboard. It only reaches Vercel
 * once Web Analytics is switched on for the project there and the site is redeployed; until then its script
 * can't load and nothing is collected. No custom events are sent.
 *
 * Off in the browser tests (docs/TESTING.md): under `next dev` the script loads from va.vercel-scripts.com,
 * and the tests fail on any request they don't expect.
 */
export function SiteAnalytics() {
  if (process.env.NEXT_PUBLIC_E2E === "1") return null
  return <Analytics />
}
