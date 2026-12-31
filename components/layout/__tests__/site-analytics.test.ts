import { Analytics } from "@vercel/analytics/next"
import { afterEach, describe, expect, it, vi } from "vitest"
import { SiteAnalytics } from "../SiteAnalytics"

// The browser tests (docs/TESTING.md) fail on any request they don't expect. Under `next dev` the analytics
// script loads from va.vercel-scripts.com, so it must not start there.
describe("SiteAnalytics", () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it("renders Vercel's Analytics component on a normal run", () => {
    expect(SiteAnalytics()?.type).toBe(Analytics)
  })

  it("renders nothing in the browser tests", () => {
    vi.stubEnv("NEXT_PUBLIC_E2E", "1")
    expect(SiteAnalytics()).toBeNull()
  })
})
