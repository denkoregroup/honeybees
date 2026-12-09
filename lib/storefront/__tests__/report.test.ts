import { beforeEach, describe, expect, it, vi } from "vitest"
import { CART_ID, LINE_ID, TOKEN, gqlData, jsonResponse, stubFetch, stubShopifyEnv } from "./helpers"

// #22: failed Storefront operations reach Sentry tagged with the operation name and status only,
// and nothing sent carries the token or the buyer's IP.

const captureException = vi.hoisted(() => vi.fn())
vi.mock("@sentry/nextjs", () => ({ captureException }))
vi.mock("next/headers", () => ({
  headers: vi.fn().mockResolvedValue(new Headers({ "x-forwarded-for": "203.0.113.7" })),
  cookies: vi.fn(),
}))

const QUERY = "query Test { shop { name } }"

async function loadClient() {
  vi.resetModules()
  return import("../client")
}

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {})
  stubShopifyEnv()
})

describe("Sentry reporting of Storefront failures", () => {
  it.each([
    ["an HTTP error status", () => new Response("boom", { status: 500 }), "500"],
    ["GraphQL errors", () => jsonResponse({ errors: [{ message: "Throttled" }] }), "200"],
  ])("sends %s once, tagged with operation and status", async (_kind, respond, status) => {
    stubFetch(respond)
    const { storefrontRequest } = await loadClient()
    await expect(storefrontRequest("getThing", QUERY, {}, ["shopify:products"])).rejects.toThrow()

    expect(captureException).toHaveBeenCalledTimes(1)
    const [error, hint] = captureException.mock.calls[0]
    expect(error).toMatchObject({ name: "ShopifyApiError", operation: "getThing" })
    expect(hint).toEqual({ tags: { operation: "getThing", status } })

    const sent = JSON.stringify(captureException.mock.calls).toLowerCase()
    for (const secret of [TOKEN, "203.0.113.7", "buyer-ip", "private-token"]) expect(sent).not.toContain(secret.toLowerCase())
  })

  it("sends cart user errors, with the operation and no cart contents", async () => {
    stubFetch(() =>
      gqlData({ cartLinesUpdate: { cart: null, userErrors: [{ code: "INVALID_MERCHANDISE_LINE", field: ["lines"] }] } })
    )
    vi.resetModules()
    const { updateLine } = await import("../cart")
    await expect(updateLine(CART_ID, LINE_ID, 2)).rejects.toThrow()

    expect(captureException).toHaveBeenCalledTimes(1)
    expect(captureException.mock.calls[0][1]).toEqual({ tags: { operation: "cartLinesUpdate", status: "none" } })
    const sent = JSON.stringify(captureException.mock.calls)
    expect(sent).not.toContain(CART_ID)
  })
})
