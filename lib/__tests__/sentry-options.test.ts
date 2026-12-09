import { afterEach, describe, expect, it, vi } from "vitest"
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

// The e2e run sets NEXT_PUBLIC_E2E so its fake outages never reach the real Sentry project.
describe("Sentry on and off", () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it("is on by default", async () => {
    expect((await import("../sentry-options")).SENTRY_ENABLED).toBe(true)
  })

  it("is off under next dev", async () => {
    vi.stubEnv("NODE_ENV", "development")
    vi.resetModules()
    expect((await import("../sentry-options")).SENTRY_ENABLED).toBe(false)
  })

  it("is on in production builds", async () => {
    vi.stubEnv("NODE_ENV", "production")
    vi.resetModules()
    expect((await import("../sentry-options")).SENTRY_ENABLED).toBe(true)
  })

  it("is off when the browser tests ask", async () => {
    vi.stubEnv("NEXT_PUBLIC_E2E", "1")
    vi.resetModules()
    expect((await import("../sentry-options")).SENTRY_ENABLED).toBe(false)
  })
})
