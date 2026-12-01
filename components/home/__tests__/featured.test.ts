import { describe, expect, it } from "vitest"
import type { ProductSummary } from "@/lib/storefront/types"
import { HERO_COUNT, heroProducts, MOBILE_FEATURED_COUNT, mobileFeatured } from "../featured"

describe("mobileFeatured", () => {
  it("keeps the first four of twelve products, in order", () => {
    const products = Array.from({ length: 12 }, (_, i) => i)
    expect(mobileFeatured(products)).toEqual([0, 1, 2, 3])
    expect(MOBILE_FEATURED_COUNT).toBe(4)
  })

  it("shows all of them when there are fewer than four", () => {
    expect(mobileFeatured([1, 2])).toEqual([1, 2])
    expect(mobileFeatured([])).toEqual([])
  })

  it("does not change the list it is given", () => {
    const products = [1, 2, 3, 4, 5]
    mobileFeatured(products)
    expect(products).toHaveLength(5)
  })
})

describe("heroProducts", () => {
  const product = (id: string, image: boolean) =>
    ({ id, featuredImage: image ? { url: `https://cdn.example/${id}.jpg`, altText: null, width: null, height: null } : null }) as ProductSummary

  it("keeps the first three products that have a photo, in order", () => {
    const products = [product("a", false), product("b", true), product("c", true), product("d", true), product("e", true)]
    expect(heroProducts(products).map((p) => p.id)).toEqual(["b", "c", "d"])
    expect(HERO_COUNT).toBe(3)
  })

  it("returns fewer when fewer have a photo", () => {
    expect(heroProducts([product("a", true), product("b", false)]).map((p) => p.id)).toEqual(["a"])
    expect(heroProducts([])).toEqual([])
  })
})
