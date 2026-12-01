import type { Image, ProductSummary } from "@/lib/storefront/types"

/** The homepage loads 12 featured products for the desktop carousel; phones show the first 4. */
export const MOBILE_FEATURED_COUNT = 4

export function mobileFeatured<T>(products: T[]): T[] {
  return products.slice(0, MOBILE_FEATURED_COUNT)
}

/** The desktop hero frames this many product photos. */
export const HERO_COUNT = 3

export type HeroProduct = ProductSummary & { featuredImage: Image }

/** The first few products that have a photo, since an empty frame would look broken. */
export function heroProducts(products: ProductSummary[]): HeroProduct[] {
  return products.filter((p): p is HeroProduct => p.featuredImage !== null).slice(0, HERO_COUNT)
}
