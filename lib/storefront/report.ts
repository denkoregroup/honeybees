import "server-only"

import * as Sentry from "@sentry/nextjs"
import type { ShopifyApiError } from "./errors"

/**
 * Send a failed Storefront operation to Sentry, tagged with the operation name and status only so
 * failures can be grouped and filtered. The error object carries no tokens or headers (see errors.ts).
 * Sentry ignores an error object it has already captured, so the same error reaching Next's own
 * request-error hook later does not create a second event.
 */
export function reportShopifyError(error: ShopifyApiError): void {
  Sentry.captureException(error, { tags: { operation: error.operation, status: String(error.status ?? "none") } })
}
