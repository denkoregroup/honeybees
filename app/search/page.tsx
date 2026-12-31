import type { Metadata } from "next"
import Link from "next/link"
import { ProductCard } from "@/components/features/ProductCard"
import { cleanSearchTerm } from "@/lib/search"
import { searchProducts } from "@/lib/storefront"

interface Props {
  searchParams: Promise<{ q?: string | string[] }>
}

// Results depend on what a visitor typed, so keep them out of search engines. Crawlers have to be
// allowed to fetch the page to see this, so /search is not in robots.txt either (nor in the sitemap).
export const metadata: Metadata = {
  title: "Search",
  robots: { index: false, follow: true },
}

// Largest page the Storefront API allows; there is no pagination UI (same as /shop).
const RESULTS_PER_SEARCH = 250

export default async function SearchPage({ searchParams }: Props) {
  const term = cleanSearchTerm((await searchParams).q)
  const products = term ? (await searchProducts(term, { first: RESULTS_PER_SEARCH })).items : []

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-[28px] font-black text-[var(--color-ink)]">SEARCH</h1>

      {!term ? (
        <p className="mt-4 text-[14px] text-[var(--color-secondary)]">
          Type a product name in the search box to find it, or{" "}
          <Link href="/shop" className="focus-ring font-semibold text-[var(--color-coral-ink)] underline underline-offset-2">
            browse Shop All
          </Link>
          .
        </p>
      ) : products.length > 0 ? (
        <>
          <p className="mt-2 break-words text-[14px] text-[var(--color-secondary)]">
            {products.length} product{products.length !== 1 ? "s" : ""} for “{term}”
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      ) : (
        <div className="mt-4">
          <p className="break-words text-[14px] text-[var(--color-secondary)]">
            No products found for “{term}”. Check the spelling, try a shorter word, or{" "}
            <Link href="/shop" className="focus-ring font-semibold text-[var(--color-coral-ink)] underline underline-offset-2">
              browse Shop All
            </Link>
            .
          </p>
          {/* Same custom order link as the footer and /collections: /contact */}
          <div className="mt-10 rounded-2xl bg-[var(--color-ink)] px-8 py-10 text-center text-white">
            <h2 className="text-[24px] font-black">DON&apos;T SEE IT? WE DO CUSTOM ORDERS!</h2>
            <p className="mt-2 text-[14px] text-gray-300">
              Any name, any photo, any design. Tell us what you have in mind.
            </p>
            <Link
              href="/contact"
              className="focus-ring mt-6 inline-block rounded-full bg-[var(--color-coral)] px-8 py-3 text-[14px] font-bold text-[var(--color-ink)] transition-all hover:bg-[var(--color-coral-dark)]"
            >
              REQUEST A CUSTOM ORDER <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
