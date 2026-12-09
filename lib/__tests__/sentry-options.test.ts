import { describe, expect, it, vi } from "vitest"
import { sentryDataCollection } from "../sentry-options"

// The cart cookie holds the cart's secret key, the contact form holds a customer's name and email, and
// request headers carry the buyer's IP. None of it may leave for Sentry, so each category must be off
// outright: a deny-list would still send whatever it doesn't name.
describe("Sentry data collection", () => {
  it.each(["userInfo", "cookies", "httpHeaders", "urlQueryParams", "stackFrameVariables", "databaseQueryData", "queues"] as const)(
    "has %s switched off",
    (key) => {
      expect(sentryDataCollection[key]).toBe(false)
    }
  )

  it("collects no HTTP bodies", () => {
    expect(sentryDataCollection.httpBodies).toEqual([])
  })
})

// `next dev` (a laptop, the e2e tests) must not send events: the e2e fixtures reject unknown requests,
// and deliberate test failures would use up the free quota.
describe("Sentry enabled", () => {
  it.each([
    ["development", false],
    ["test", false],
    ["production", true],
  ])("NODE_ENV=%s: %s", async (nodeEnv, enabled) => {
    vi.stubEnv("NODE_ENV", nodeEnv)
    vi.resetModules()
    const { sentryEnabled } = await import("../sentry-options")
    expect(sentryEnabled).toBe(enabled)
  })
})
