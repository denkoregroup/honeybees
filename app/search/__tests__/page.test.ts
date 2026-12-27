import { isValidElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { beforeEach, describe, expect, it, vi } from "vitest"
import type { ProductSummary } from "@/lib/storefront/types"

const searchProducts = vi.hoisted(() => vi.fn())
vi.mock("@/lib/storefront", () => ({ searchProducts }))

const usd = (amount: string) => ({ amount, currencyCode: "USD" })
const product = (title: string, handle: string): ProductSummary => ({
  id: `gid://shopify/Product/${handle}`,
  title,
  handle,
  tags: [],
  availableForSale: true,
  featuredImage: null,
  priceRange: { min: usd("20.0"), max: usd("20.0") },
  compareAtPriceRange: null,
  collections: [{ id: "gid://shopify/Collection/1", title: "Drinkware", handle: "drinkware" }],
})
const page = (items: ProductSummary[]) => ({ items, pageInfo: { hasNextPage: false, endCursor: null } })

async function render(q?: string | string[]) {
  const { default: SearchPage } = await import("../page")
  const element = await SearchPage({ searchParams: Promise.resolve(q === undefined ? {} : { q }) })
  expect(isValidElement(element)).toBe(true)
  return renderToStaticMarkup(element)
}

beforeEach(() => {
  searchProducts.mockReset().mockResolvedValue(page([]))
})

describe("search page metadata", () => {
  it("keeps results out of search engines but lets crawlers follow the links", async () => {
    const { metadata } = await import("../page")
    expect(metadata.robots).toEqual({ index: false, follow: true })
    expect(metadata.title).toBe("Search")
  })
})

describe("search page without a search", () => {
  it.each([undefined, "", "   ", []])("asks for a term and does not call Shopify for q=%j", async (q) => {
    const html = await render(q)
    expect(searchProducts).not.toHaveBeenCalled()
    expect(html).toContain("Type a product name")
    expect(html).toContain('href="/shop"')
    expect(html).not.toContain("No products found")
  })
})

describe("search page with results", () => {
  it("searches for the trimmed term and shows each product as a card", async () => {
    searchProducts.mockResolvedValue(page([product("Bee Kind Tumbler", "bee-kind-tumbler"), product("Sip Mug", "sip-mug")]))
    const html = await render("  tumbler ")

    expect(searchProducts).toHaveBeenCalledWith("tumbler", { first: 250 })
    expect(html).toContain("2 products for “tumbler”")
    expect(html).toContain('href="/shop/drinkware/bee-kind-tumbler"')
    expect(html).toContain("Sip Mug")
    expect(html).not.toContain("REQUEST A CUSTOM ORDER")
  })

  it("says '1 product' for a single result", async () => {
    searchProducts.mockResolvedValue(page([product("Sip Mug", "sip-mug")]))
    expect(await render("mug")).toContain("1 product for “mug”")
  })

  it("uses the first value when q is repeated", async () => {
    await render(["first", "second"])
    expect(searchProducts).toHaveBeenCalledWith("first", { first: 250 })
  })
})

describe("search page with no results", () => {
  it("says so and points to custom orders on /contact", async () => {
    const html = await render("unicorn")

    expect(html).toContain("No products found for “unicorn”")
    expect(html).toMatch(/<a [^>]*href="\/contact"[^>]*>REQUEST A CUSTOM ORDER/)
    expect(html).toContain('href="/shop"')
  })
})

describe("search page with odd input", () => {
  it("shows markup in the term as text, never as markup", async () => {
    const html = await render("<script>alert(1)</script>")

    expect(searchProducts).toHaveBeenCalledWith("<script>alert(1)</script>", { first: 250 })
    expect(html).not.toContain("<script>")
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;")
  })

  it("cuts a very long term to 100 characters", async () => {
    const html = await render("a".repeat(5000))

    expect(searchProducts).toHaveBeenCalledWith("a".repeat(100), { first: 250 })
    expect(html).toContain(`“${"a".repeat(100)}”`)
    expect(html).not.toContain("a".repeat(101))
  })

  it("keeps an emoji term whole", async () => {
    const html = await render("🐢 tee")

    expect(searchProducts).toHaveBeenCalledWith("🐢 tee", { first: 250 })
    expect(html).toContain("“🐢 tee”")
  })

  it("does not split an emoji at the length cap", async () => {
    await render("🐢".repeat(150))
    expect(searchProducts).toHaveBeenCalledWith("🐢".repeat(100), { first: 250 })
  })
})

describe("search page when Shopify is down", () => {
  it("lets the error reach the app's error page", async () => {
    searchProducts.mockRejectedValue(new Error("down"))
    await expect(render("tee")).rejects.toThrow("down")
  })
})
