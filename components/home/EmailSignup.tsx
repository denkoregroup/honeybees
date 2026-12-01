"use client"

import { useState } from "react"
import { Mail } from "lucide-react"
import { CONTACT_EMAIL } from "@/lib/site"

/** The newsletter box. Hidden until #13 decides on a newsletter; the page shows EmailSignup (a say-hello strip) instead. */
export function NewsletterBox() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setStatus("loading")
    setErrorMessage("")
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null
        setErrorMessage(data?.error ?? "")
        setStatus("error")
        return
      }
      setStatus("success")
      setEmail("")
    } catch {
      setStatus("error")
    }
  }

  return (
    <>
    {/* Mobile (below md): no band, straight on cream */}
    <section className="px-4 pb-8 md:hidden">
      <h2 className="text-center text-[28px] leading-10" style={{ fontFamily: "var(--font-pacifico)", color: "var(--color-ink)" }}>
        Join the hive!
      </h2>
      <p className="mt-2 text-center text-[16px] leading-6" style={{ fontFamily: "var(--font-inter)", color: "var(--color-ink)" }}>
        Be the first to know about new arrivals, sales &amp; more!
      </p>

      {status === "success" ? (
        <p role="status" className="mt-4 text-center text-[16px] font-bold" style={{ fontFamily: "var(--font-montserrat)", color: "var(--color-ink)" }}>
          You&apos;re in! Welcome to the hive 🐝
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
          <label htmlFor="signup-email-mobile" className="sr-only">
            Email address
          </label>
          <input
            id="signup-email-mobile"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address..."
            className="focus-ring h-11 w-full rounded-md border px-4 text-[16px] placeholder:text-[var(--color-gray)]"
            style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)", color: "var(--color-ink)", fontFamily: "var(--font-inter)" }}
          />
          <button type="submit" disabled={status === "loading"} className="btn-primary focus-ring w-full disabled:opacity-60">
            {status === "loading" ? "Joining…" : "Join now"}
          </button>
        </form>
      )}

      {status === "error" && (
        <p role="alert" className="mt-3 text-center text-[14px]" style={{ fontFamily: "var(--font-inter)", color: "var(--color-coral-ink)" }}>
          Something went wrong. Please try again!
        </p>
      )}
    </section>

    <section
      className="hidden md:block"
      style={{
        backgroundColor: "white",
        borderTop: "1px solid var(--color-border)",
        borderBottom: "1px solid var(--color-border)",
        padding: "20px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "160px 1fr",
          gap: "24px",
          alignItems: "center",
        }}
        className="signup-grid"
      >
        {/* Col 1 — Bee illustration */}
        <div
          className="hidden md:flex items-center justify-center"
        >
          {/* TODO: real bee + flower illustration from Sarah */}
          <div aria-hidden style={{ width: "120px", height: "80px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "48px" }}>
            🐝🌸
          </div>
        </div>

        {/* Col 2 — Heading + form */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "8px" }}>
          <h2 style={{ fontFamily: "var(--font-pacifico)", fontSize: "20px", color: "var(--color-black)", margin: 0 }}>
            <span aria-hidden>🐝 </span>JOIN THE HIVE!
          </h2>
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "12px", color: "var(--color-gray)", margin: 0 }}>
            Be the first to know about new arrivals, sales &amp; more! 🌻
          </p>

          {status === "success" ? (
            <p
              role="status"
              style={{
                backgroundColor: "var(--color-primary)",
                borderRadius: "9999px",
                padding: "10px 16px",
                fontFamily: "var(--font-montserrat)",
                fontSize: "13px",
                fontWeight: 700,
                color: "var(--color-ink)",
                margin: 0,
              }}
            >
              You&apos;re in! Welcome to the hive 🐝
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "row", gap: "8px", alignItems: "center" }}
            >
              <label htmlFor="signup-email-desktop" className="sr-only">
                Email address
              </label>
              <input
                id="signup-email-desktop"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="focus-ring"
                style={{
                  flex: 1,
                  maxWidth: "280px",
                  height: "38px",
                  borderRadius: "9999px",
                  border: "1px solid var(--color-gray)",
                  padding: "0 16px",
                  fontFamily: "var(--font-inter)",
                  fontSize: "13px",
                }}
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="focus-ring"
                style={{
                  height: "38px",
                  padding: "0 20px",
                  borderRadius: "9999px",
                  backgroundColor: "var(--color-primary)",
                  color: "var(--color-ink)",
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "13px",
                  fontWeight: 700,
                  border: "none",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--color-primary-dark)" }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--color-primary)" }}
              >
                {status === "loading" ? "Joining…" : "JOIN NOW"}
              </button>
            </form>
          )}

          {status === "error" && (
            <p role="alert" style={{ fontFamily: "var(--font-inter)", fontSize: "12px", color: "var(--color-coral-ink)", margin: 0 }}>
              {errorMessage || "Something went wrong. Please try again!"}
            </p>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .signup-grid {
            grid-template-columns: 120px 1fr !important;
            gap: 16px !important;
          }
        }
        @media (max-width: 768px) {
          .signup-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
            text-align: center;
          }
        }
      `}</style>
    </section>
    </>
  )
}

export function EmailSignup() {
  return (
    <section
      aria-label="Say hello"
      className="px-4 py-8 text-center"
      style={{ backgroundColor: "white", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }}
    >
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="focus-ring inline-flex items-center gap-3 rounded-full"
        style={{ fontFamily: "var(--font-montserrat)", fontSize: "14px", fontWeight: 700, color: "var(--color-ink)" }}
      >
        <span
          className="flex h-9 w-9 items-center justify-center rounded-full"
          style={{ backgroundColor: "var(--color-coral-ink)", color: "white" }}
        >
          <Mail className="h-4 w-4" aria-hidden />
        </span>
        Say hello: {CONTACT_EMAIL}
      </a>
    </section>
  )
}
