import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

const ROOT = join(__dirname, "..", "..")
const SOURCE_DIRS = ["app", "components", "lib"]
const SOURCE_FILE = /\.(ts|tsx)$/

/** Every source file under a directory, this test file excluded (it names the old domain on purpose). */
function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return sourceFiles(path)
    return SOURCE_FILE.test(entry.name) && path !== __filename ? [path] : []
  })
}

describe("contact address", () => {
  it("never mentions honeybeedesigns.com, a domain the shop does not own", () => {
    const files = SOURCE_DIRS.flatMap((dir) => sourceFiles(join(ROOT, dir)))
    expect(files.length).toBeGreaterThan(0)
    const offenders = files.filter((file) => /honeybeedesigns\.com/i.test(readFileSync(file, "utf8")))
    expect(offenders.map((file) => file.slice(ROOT.length + 1))).toEqual([])
  })
})
