"use client"

import { useId } from "react"
import { Search } from "lucide-react"
import { MAX_SEARCH_LENGTH } from "@/lib/search"

/**
 * A plain GET form to /search, so it works without JavaScript. The header renders it twice (phone and
 * desktop layouts); only one is ever visible, hence one id per copy.
 */
export function HeaderSearch({ className }: { className?: string }) {
  const id = useId()
  return (
    <form role="search" action="/search" method="get" className={className}>
      <label htmlFor={id} className="sr-only">
        Search products
      </label>
      <div className="flex h-11 items-center rounded-full border bg-white pl-4 pr-1" style={{ borderColor: "var(--color-border)" }}>
        <input
          id={id}
          type="search"
          name="q"
          maxLength={MAX_SEARCH_LENGTH}
          autoComplete="off"
          placeholder="Search products"
          className="min-w-0 flex-1 bg-transparent text-[14px] text-[var(--color-ink)] placeholder:text-[var(--color-secondary)] focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Search"
          className="focus-ring flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
        >
          <Search className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </form>
  )
}
