import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import ContactPage from "../../app/contact/page"
import { ContactForm } from "../features/ContactForm"

describe("contact page", () => {
  it("gives Sarah's reply time and no business hours", async () => {
    const html = renderToStaticMarkup(await Promise.resolve(createElement(ContactPage)))
    expect(html).toContain("We reply within 1–2 business days")
    expect(html).not.toMatch(/hours|weekends/i)
  })
})

describe("contact form", () => {
  const html = renderToStaticMarkup(createElement(ContactForm))

  it("has no file attachment, since the file was never sent to /api/contact", () => {
    expect(html).not.toContain('type="file"')
    expect(html).not.toMatch(/attach a file/i)
  })

  it("keeps its other fields and the submit button", () => {
    for (const id of ["cf-name", "cf-email", "cf-subject", "cf-message"]) expect(html).toContain(`id="${id}"`)
    expect(html).toContain("SEND MESSAGE")
  })
})
