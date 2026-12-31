/** Longest search term we send to Shopify or accept in the search box. */
export const MAX_SEARCH_LENGTH = 100

/**
 * The search term from a `?q=` value: trimmed and cut to MAX_SEARCH_LENGTH characters (whole
 * characters, so an emoji is never split). A repeated `?q=a&q=b` uses the first value. Empty means
 * "no search yet".
 */
export function cleanSearchTerm(raw: string | string[] | undefined): string {
  const value = Array.isArray(raw) ? raw[0] : raw
  return Array.from(value?.trim() ?? "")
    .slice(0, MAX_SEARCH_LENGTH)
    .join("")
    .trim()
}
