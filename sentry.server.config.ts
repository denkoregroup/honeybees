// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";
import { SENTRY_DSN, SENTRY_ENABLED, sentryDataCollection } from "./lib/sentry-options";

if (SENTRY_ENABLED) {
  Sentry.init({
    dsn: SENTRY_DSN,
    dataCollection: sentryDataCollection,
  });
}
