import { expect, test } from "./fixtures/test"
import { CHECKOUT_URL } from "./fixtures/storefront"

test("pick a variant, add it, change the quantity and remove it", async ({ page, shop }) => {
  await page.goto("/shop/e2e-fake-collection/e2e-fake-tumbler")

  const add = page.getByRole("button", { name: "Add to cart" })
  await expect(add).toBeDisabled()
  // Retried because a click before the page hydrates does nothing.
  const large = page.getByRole("button", { name: "Large", exact: true })
  await expect(async () => {
    await large.click()
    await expect(large).toHaveAttribute("aria-pressed", "true", { timeout: 1000 })
  }).toPass()
  await page.getByRole("button", { name: "Increase quantity" }).click()
  await add.click()

  const drawer = page.getByRole("dialog")
  const line = drawer.getByRole("listitem")
  await expect(line).toContainText("Fake Test Tumbler")
  await expect(line).toContainText("Large")
  await expect(line).toContainText("$44.44")
  await expect(drawer.getByText("Subtotal").locator("..")).toContainText("$44.44")

  // A fresh load: the cart comes back through the cookie.
  await page.goto("/cart")
  const main = page.getByRole("main")
  const total = main.getByText("Estimated Total").locator("..")
  await expect(total).toContainText("$44.44")
  await expect(main.getByRole("link", { name: "Checkout" })).toHaveAttribute("href", CHECKOUT_URL)

  await main.getByRole("button", { name: "Increase quantity of Fake Test Tumbler" }).click()
  await expect(total).toContainText("$66.66")
  await main.getByRole("button", { name: "Decrease quantity of Fake Test Tumbler" }).click()
  await expect(total).toContainText("$44.44")

  await main.getByRole("button", { name: "Remove Fake Test Tumbler" }).click()
  await expect(main.getByRole("heading", { name: "Your cart is empty" })).toBeVisible()
  // Every change went to Shopify (cart reads are left out).
  expect(shop.operations.filter((name) => /^Cart(Create|Lines)/.test(name))).toEqual([
    "CartCreate",
    "CartLinesUpdate",
    "CartLinesUpdate",
    "CartLinesRemove",
  ])
})
