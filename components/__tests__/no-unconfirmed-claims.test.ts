import { readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import FaqPage from "../../app/faq/page"
import ContactPage from "../../app/contact/page"
import type { ProductSummary } from "@/lib/storefront/types"
import { HeroSection } from "../home/HeroSection"
import { EmailSignup } from "../home/EmailSignup"
import { TrustBar } from "../home/TrustBar"
import { heroProducts } from "../home/featured"
import { CONTACT_EMAIL } from "@/lib/site"

// Claims Sarah hasn't confirmed (#74), plus the hero placeholder and the social links David asked to remove (#79).
// If one comes back, this fails; add it back only once Sarah has confirmed it.
const REMOVED = [
  /Easy returns/i,
  /Expedited/i,
  /Mon–Fri/,
  /24\s?hrs/i,
  /Fast turnaround/i,
  /Fast, reliable shipping/i,
  /Product photos coming from Sarah/i,
  /image slots ready/i,
  /(facebook|instagram|tiktok|pinterest)\.com/i,
  /\bupload/i, // the contact form takes no files, so the site says "send" (#74)
]

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (name === "node_modules" || name === ".next" || name === "__tests__") return []
    if (statSync(path).isDirectory()) return sourceFiles(path)
    return /\.(tsx?|md)$/.test(name) ? [path] : []
  })
}

const product = {
  id: "gid://shopify/Product/1",
  title: "Pink Tumbler",
  handle: "pink-tumbler",
  tags: [],
  availableForSale: true,
  featuredImage: { url: "https://cdn.shopify.com/s/files/tumbler.jpg", altText: null, width: 800, height: 1000 },
  priceRange: { min: { amount: "24.99", currencyCode: "USD" }, max: { amount: "24.99", currencyCode: "USD" } },
  compareAtPriceRange: null,
  collections: [{ id: "gid://shopify/Collection/1", title: "Tumblers", handle: "tumblers" }],
} satisfies ProductSummary

describe("removed claims stay removed", () => {
  it("appear nowhere in the app, components, lib or README source", () => {
    const root = join(__dirname, "..", "..")
    const files = [...sourceFiles(join(root, "app")), ...sourceFiles(join(root, "components")), ...sourceFiles(join(root, "lib")), join(root, "README.md")]
    const offenders = files.flatMap((file) => {
      const source = readFileSync(file, "utf8")
      return REMOVED.filter((claim) => claim.test(source)).map((claim) => `${file.replace(root, "")}: ${claim}`)
    })
    expect(offenders).toEqual([])
  })

  it("are absent from the rendered home page pieces, FAQ and contact page", async () => {
    const pages = [
      renderToStaticMarkup(createElement(HeroSection, { products: heroProducts([product]) })),
      renderToStaticMarkup(createElement(EmailSignup)),
      renderToStaticMarkup(createElement(TrustBar)),
      renderToStaticMarkup(createElement(FaqPage)),
      renderToStaticMarkup(await Promise.resolve(createElement(ContactPage))),
    ]
    for (const html of pages) for (const claim of REMOVED) expect(html).not.toMatch(claim)
  })

  it("the patterns catch each claim", () => {
    for (const text of ["Easy returns", "Expedited options", "Mon–Fri: 9am", "quote within 24hrs", "Fast turnaround", "Fast, reliable shipping straight to you!", "Product photos coming from Sarah!", "https://tiktok.com/@x"]) {
      expect(REMOVED.some((claim) => claim.test(text))).toBe(true)
    }
  })
})

describe("home page hero and say-hello strip", () => {
  it("the hero frames the live product photo and links to the product", () => {
    const html = renderToStaticMarkup(createElement(HeroSection, { products: heroProducts([product]) }))
    expect(html).toContain('src="https://cdn.shopify.com/s/files/tumbler.jpg"')
    expect(html).toContain('alt="Pink Tumbler"')
    expect(html).toContain('href="/shop/tumblers/pink-tumbler"')
    expect(html).not.toContain("data-slot")
  })

  it("the strip keeps the email link and has no signup form", () => {
    const html = renderToStaticMarkup(createElement(EmailSignup))
    expect(html).toContain(`href="mailto:${CONTACT_EMAIL}"`)
    expect(html).not.toMatch(/<form|<input/)
  })
})
