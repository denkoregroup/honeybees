import { describe, expect, it, vi } from "vitest"
import nextConfig from "../next.config"

describe("next.config images", () => {
  // Without this, /_next/image answers 400 INVALID_IMAGE_OPTIMIZE_REQUEST for every Shopify photo
  // (shop cards, product gallery, cart thumbnails).
  it("allows Shopify's CDN product images, and nothing broader", () => {
    expect(nextConfig.images?.remotePatterns).toEqual([
      { protocol: "https", hostname: "cdn.shopify.com", pathname: "/s/files/**" },
    ])
  })

  it("has no deprecated catch-all image domains", () => {
    expect(nextConfig.images?.domains).toBeUndefined()
  })
})

describe("next.config test proxy", () => {
  // It lets a request redirect the server's outgoing fetches, so it must stay off outside the e2e tests.
  it.each([
    ["development", undefined, false],
    ["development", "0", false],
    ["production", undefined, false],
    ["production", "1", false],
    ["development", "1", true],
  ])("NODE_ENV=%s, E2E_TEST_PROXY=%s: on is %s", async (nodeEnv, flag, on) => {
    vi.stubEnv("NODE_ENV", nodeEnv)
    vi.stubEnv("E2E_TEST_PROXY", flag)
    vi.resetModules()
    const { default: config } = await import("../next.config")
    expect(config.experimental?.testProxy ?? false).toBe(on)
  })
})
