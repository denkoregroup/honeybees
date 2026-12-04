// Every spec imports `test` from here. It answers the server's Storefront requests through Next's test
// proxy, keeps the browser off the network, and fails the test on any request neither expects.
import "./ipv4-only"
import { expect, test as base } from "next/experimental/testmode/playwright"
import { fakeStorefront, STORE_DOMAIN } from "./storefront"

export { expect }

const IMAGE_PREFIX = "https://cdn.shopify.com/s/files/e2e-fake/"
// A 1x1 transparent PNG, served for every fixture image.
const PIXEL = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
  "base64"
)

interface Shop {
  /** Set to true to make every Storefront request answer 500. */
  down: boolean
  /** Names of the Storefront operations the server has sent. */
  operations: string[]
}

export const test = base.extend<{ shop: Shop }>({
  shop: [
    async ({ next, context }, provide) => {
      const shop: Shop = { down: false, operations: [] }
      const unexpected: string[] = []
      const answer = fakeStorefront()

      next.onFetch(async (request) => {
        const url = new URL(request.url)
        if (url.hostname !== STORE_DOMAIN || !url.pathname.endsWith("/graphql.json")) {
          unexpected.push(`server: ${request.method} ${request.url}`)
          return "abort"
        }
        const { query, variables } = await request.json()
        const operation = /(?:query|mutation) (\w+)/.exec(query)?.[1] ?? "(unnamed)"
        shop.operations.push(operation)
        const data = answer(operation, variables ?? {})
        if (data === undefined) {
          unexpected.push(`server: unknown Storefront operation ${operation}`)
          return "abort"
        }
        return shop.down ? new Response("fixture outage", { status: 500 }) : Response.json({ data })
      })

      // Registered after Next's own route, so it runs first; fallback() hands localhost back to Next's,
      // which adds the headers that tie a request to this test. Images never reach the image optimizer.
      await context.route("**/*", (route) => {
        const url = new URL(route.request().url())
        const optimized = url.pathname === "/_next/image" ? url.searchParams.get("url") : null
        if (url.href.startsWith(IMAGE_PREFIX) || optimized?.startsWith(IMAGE_PREFIX) || optimized?.startsWith("/")) {
          return route.fulfill({ contentType: "image/png", body: PIXEL })
        }
        if (url.hostname === "localhost" && optimized === null) return route.fallback()
        unexpected.push(`browser: ${url.href}`)
        return route.abort()
      })

      await provide(shop)
      expect(unexpected, "requests the fixtures don't know").toEqual([])
    },
    { auto: true },
  ],
})
