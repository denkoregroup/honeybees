import { mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterEach, describe, expect, it, vi } from "vitest"

// On Vercel builds @sentry/nextjs writes its own app/sentry-tunnel/route.js and rewrites any request with
// Sentry's content type to it, unless `tunnelRoute` is false. Nothing here uses the tunnel (the browser
// config never sets `tunnel`), so it would only be an extra public POST endpoint that costs function calls.
describe("Sentry tunnel route", () => {
  const originalCwd = process.cwd()
  const originalArgv = process.argv
  let scratch = ""

  afterEach(() => {
    process.chdir(originalCwd)
    process.argv = originalArgv
    if (scratch) rmSync(scratch, { recursive: true, force: true })
    vi.resetModules()
  })

  it("is not added to a Vercel build", async () => {
    // The Sentry setup writes into the working directory, so run it in an empty scratch copy of the layout.
    scratch = mkdtempSync(join(tmpdir(), "sentry-tunnel-"))
    mkdirSync(join(scratch, "app"))
    process.chdir(scratch)
    process.argv = [...originalArgv, "build"]
    vi.stubEnv("VERCEL", "1")
    vi.stubEnv("VERCEL_ENV", "production")

    const config = (await import("../../next.config")).default

    expect(readdirSync(join(scratch, "app"))).toEqual([])
    expect(config.rewrites).toBeUndefined()
  })
})
