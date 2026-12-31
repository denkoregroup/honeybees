import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import { Header } from "../Header"

vi.mock("next/navigation", () => ({ usePathname: () => "/" }))

const html = renderToStaticMarkup(createElement(Header))
const tags = (name: string) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "g"))].map(([tag]) => tag)
const attr = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`, "i").exec(tag)?.[1]

describe("header search", () => {
  // The header has a phone layout and a desktop layout; each has its own box.
  const forms = tags("form")
  const inputs = tags("input")

  it("has a search box in both layouts", () => {
    expect(forms).toHaveLength(2)
    expect(inputs).toHaveLength(2)
  })

  it("is a plain GET form to /search that works without JavaScript", () => {
    for (const form of forms) {
      expect(attr(form, "role")).toBe("search")
      expect(attr(form, "action")).toBe("/search")
      expect(attr(form, "method")).toBe("get")
    }
    for (const input of inputs) {
      expect(attr(input, "name")).toBe("q")
      expect(attr(input, "type")).toBe("search")
      expect(attr(input, "maxlength")).toBe("100")
    }
  })

  it("gives each input its own label, so the two copies never share an id", () => {
    const ids = inputs.map((input) => attr(input, "id"))
    expect(new Set(ids).size).toBe(2)
    for (const id of ids) {
      expect(id).toBeTruthy()
      expect(html).toMatch(new RegExp(`<label for="${id}"[^>]*>Search products</label>`))
    }
  })

  it("has a named submit button in each box", () => {
    const submits = tags("button").filter((b) => attr(b, "type") === "submit")
    expect(submits).toHaveLength(2)
    for (const submit of submits) expect(attr(submit, "aria-label")).toBe("Search")
  })
})
