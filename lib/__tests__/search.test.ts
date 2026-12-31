import { describe, expect, it } from "vitest"
import { MAX_SEARCH_LENGTH, cleanSearchTerm } from "../search"

describe("cleanSearchTerm", () => {
  it.each([undefined, "", "   ", "\t\n", []])("is empty (no search yet) for %j", (raw) => {
    expect(cleanSearchTerm(raw)).toBe("")
  })

  it("trims", () => expect(cleanSearchTerm("  bee tumbler \n")).toBe("bee tumbler"))
  it("keeps inner spaces and odd characters as typed", () => {
    expect(cleanSearchTerm('a  "b" <c> & d:e')).toBe('a  "b" <c> & d:e')
  })
  it("uses the first value of a repeated parameter", () => expect(cleanSearchTerm(["one", "two"])).toBe("one"))

  it("cuts to the cap, then trims again", () => {
    expect(MAX_SEARCH_LENGTH).toBe(100)
    expect(cleanSearchTerm("x".repeat(500))).toBe("x".repeat(100))
    expect(cleanSearchTerm("x".repeat(99) + "   y")).toBe("x".repeat(99))
  })

  it("counts whole characters, so an emoji is never split", () => {
    const cut = cleanSearchTerm("🐢".repeat(150))
    expect(cut).toBe("🐢".repeat(100))
    expect(cut).not.toMatch(/[\ud800-\udbff](?![\udc00-\udfff])/)
  })
})
