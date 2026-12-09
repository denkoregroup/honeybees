import { describe, expect, it } from "vitest"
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
