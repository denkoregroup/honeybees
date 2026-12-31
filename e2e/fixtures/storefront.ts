// A stand-in for the Shopify Storefront API: answers by GraphQL operation name from catalog.json,
// with one in-memory cart per test. Everything in it is made up.
import catalog from "./catalog.json"

// .invalid never resolves, so a request that slips past the test proxy cannot reach any store.
export const STORE_DOMAIN = "e2e-fake-store.invalid"
export const CHECKOUT_URL = `https://${STORE_DOMAIN}/checkouts/e2e-fake-cart`
const CART_ID = "gid://shopify/Cart/e2e-fake-cart?key=e2e-fake"

interface Line {
  id: string
  merchandiseId: string
  quantity: number
  attributes?: { key: string; value: string }[]
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- GraphQL variables differ per operation
type Variables = Record<string, any>

const money = (amount: number) => ({ amount: amount.toFixed(2), currencyCode: "USD" })
const connection = <T>(nodes: T[]) => ({ nodes, pageInfo: { hasNextPage: false, endCursor: null } })
const productsIn = (handle: string) =>
  catalog.products.filter((p) => p.collections.nodes.some((c) => c.handle === handle))

export function fakeStorefront() {
  let lines: Line[] = []
  let nextLine = 1

  const add = (added: Omit<Line, "id">[]) => {
    for (const line of added) lines.push({ ...line, id: `gid://shopify/CartLine/${nextLine++}` })
  }

  const cart = () => {
    const nodes = lines.map(({ id, merchandiseId, quantity, attributes }) => {
      const product = catalog.products.find((p) => p.variants.nodes.some((v) => v.id === merchandiseId))
      const variant = product?.variants.nodes.find((v) => v.id === merchandiseId)
      if (!product || !variant) throw new Error(`No fixture variant ${merchandiseId}`)
      const price = Number(variant.price.amount)
      return {
        id,
        quantity,
        attributes: attributes ?? [],
        cost: { amountPerQuantity: money(price), totalAmount: money(price * quantity) },
        merchandise: { title: variant.title, image: product.featuredImage, product: { title: product.title } },
      }
    })
    const total = money(nodes.reduce((sum, line) => sum + Number(line.cost.totalAmount.amount), 0))
    return {
      id: CART_ID,
      checkoutUrl: CHECKOUT_URL,
      totalQuantity: nodes.reduce((sum, line) => sum + line.quantity, 0),
      cost: { subtotalAmount: total, totalAmount: total },
      lines: { nodes },
    }
  }
  const payload = () => ({ cart: cart(), userErrors: [] })

  const operations: Record<string, (variables: Variables) => unknown> = {
    ShopPolicies: () => ({ shop: catalog.policies }),
    Products: () => ({ products: connection(catalog.products) }),
    // Just enough to prove the page is wired to the query: Shopify's real ranking isn't reproduced.
    SearchProducts: ({ query }) => ({
      search: connection(catalog.products.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))),
    }),
    ProductByHandle: ({ handle }) => ({ product: catalog.products.find((p) => p.handle === handle) ?? null }),
    Collections: () => ({
      collections: connection(
        catalog.collections.map((c) => ({ ...c, products: { nodes: productsIn(c.handle).slice(0, 1) } }))
      ),
    }),
    CollectionByHandle: ({ handle }) => {
      const found = catalog.collections.find((c) => c.handle === handle)
      return { collection: found ? { ...found, products: connection(productsIn(handle)) } : null }
    },
    Cart: ({ id }) => ({ cart: id === CART_ID ? cart() : null }),
    CartCreate: (v) => {
      lines = []
      add(v.lines)
      return { cartCreate: payload() }
    },
    CartLinesAdd: (v) => {
      add(v.lines)
      return { cartLinesAdd: payload() }
    },
    CartLinesUpdate: (v) => {
      for (const { id, quantity } of v.lines) {
        lines = lines.map((line) => (line.id === id ? { ...line, quantity } : line))
      }
      return { cartLinesUpdate: payload() }
    },
    CartLinesRemove: (v) => {
      lines = lines.filter((line) => !v.lineIds.includes(line.id))
      return { cartLinesRemove: payload() }
    },
  }

  /** The `data` for a request, or undefined for an operation the fixtures don't know. */
  return (operation: string, variables: Variables) => operations[operation]?.(variables)
}
