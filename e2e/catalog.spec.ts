import { expect, test } from "./fixtures/test"

test("home shows collection tiles and products", async ({ page }, testInfo) => {
  await page.goto("/")

  // A curated category tile: its label is the app's, and it only shows when the collection has products.
  await expect(page.getByRole("link", { name: "APPAREL", exact: true })).toHaveAttribute("href", "/shop/apparel-1")
  await expect(page.getByRole("link", { name: /Fake Test Tumbler/ }).first()).toBeVisible()

  // The other collections' tiles are a desktop-only section.
  if (testInfo.project.name === "desktop") {
    const tile = page.getByRole("link", { name: "Fake Test Collection", exact: true })
    await expect(tile).toHaveAttribute("href", "/shop/e2e-fake-collection")
  }
})

test("a collection page lists its products", async ({ page }) => {
  await page.goto("/shop/e2e-fake-collection")

  await expect(page.getByRole("heading", { level: 1, name: "FAKE TEST COLLECTION" })).toBeVisible()
  await expect(page.getByText("1 product", { exact: true })).toBeVisible()
  await expect(page.getByRole("link", { name: /Fake Test Tumbler.*\$11\.11/ })).toHaveAttribute(
    "href",
    "/shop/e2e-fake-collection/e2e-fake-tumbler"
  )
  await expect(page.getByRole("link", { name: /Fake Test Shirt/ })).toHaveCount(0)
})

for (const path of ["/shop/no-such-collection", "/shop/e2e-fake-collection/no-such-product"]) {
  test(`${path} shows the 404 page`, async ({ page }) => {
    const response = await page.goto(path)

    expect(response?.status()).toBe(404)
    await expect(page.getByRole("heading", { name: "We couldn't find that page" })).toBeVisible()
  })
}

test("a Shopify outage shows the friendly page without error detail", async ({ page, shop }) => {
  await page.goto("/shop")
  await expect(page.getByRole("link", { name: /Fake Test Tumbler/ })).toBeVisible()

  // The same page again: it must not be served from a cached catalog response.
  shop.down = true
  await page.reload()

  const main = page.getByRole("main")
  await expect(main.getByRole("heading", { name: "We'll be back soon" })).toBeVisible()
  await expect(main.getByRole("button", { name: "Try again" })).toBeVisible()
  // The page's own content only: `next dev` adds an error overlay outside it that does show stacks.
  await expect(main).not.toContainText(/Shopify|getProducts|Error|500|fixture outage|\bat \S+ \(/i)
})

const STATIC_PAGES = [
  ["/faq", "FAQ"],
  ["/about", "The Story Behind the Hive"],
  ["/contact", "CONTACT US"],
]

for (const [path, heading] of STATIC_PAGES) {
  test(`${path} renders`, async ({ page }) => {
    await page.goto(path)

    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible()
  })
}

test("the header search box finds a product", async ({ page }) => {
  await page.goto("/about")
  // Only one of the header's two search forms (phone and desktop) is visible at a time.
  await page.getByRole("searchbox", { name: "Search products" }).fill("  tumbler ")
  await page.getByRole("searchbox", { name: "Search products" }).press("Enter")

  await expect(page).toHaveURL(/\/search\?q=(%20|\+)*tumbler/)
  await expect(page.getByRole("heading", { level: 1, name: "SEARCH" })).toBeVisible()
  await expect(page.getByRole("link", { name: /Fake Test Tumbler.*\$11\.11/ })).toBeVisible()
  await expect(page.getByRole("link", { name: /Fake Test Shirt/ })).toHaveCount(0)
})

test("a search with no matches points to custom orders", async ({ page }) => {
  await page.goto("/search?q=zzzz")

  await expect(page.getByText("No products found for “zzzz”", { exact: false })).toBeVisible()
  await expect(page.getByRole("link", { name: /REQUEST A CUSTOM ORDER/ })).toHaveAttribute("href", "/contact")
})
