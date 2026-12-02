"use client"

import Link from "next/link"
import type { HeroProduct } from "./featured"

interface HeroSectionProps {
  /** The first few live products; the desktop hero frames their photos. */
  products: HeroProduct[]
}

export function HeroSection({ products }: HeroSectionProps) {
  return (
    <>
    {/* Mobile (below md): no card, straight on cream */}
    <section className="px-4 pb-8 pt-6 md:hidden">
      <span
        className="inline-block rounded-full px-3.5 py-1 text-[11px] font-bold tracking-[0.05em]"
        style={{ backgroundColor: "var(--color-honey-yellow)", color: "var(--color-ink)", fontFamily: "var(--font-montserrat)" }}
      >
        MADE JUST FOR YOU!
      </span>

      <h1
        className="mt-4 text-[40px] font-extrabold uppercase leading-[40px]"
        style={{ fontFamily: "var(--font-montserrat)", color: "var(--color-ink)" }}
      >
        Cute. Custom. <span style={{ color: "var(--color-coral-display)" }}>Made</span>
      </h1>
      <p className="mt-2 text-[24px] leading-8" style={{ fontFamily: "var(--font-pacifico)", color: "var(--color-ink)" }}>
        to make you smile!
      </p>

      <Link href="/shop" className="btn-primary focus-ring mt-6 w-full">
        Shop now <span aria-hidden>♥</span>
      </Link>
    </section>

    <section
      className="relative hidden w-full overflow-hidden md:block"
      style={{
        backgroundColor: "#FFFFFF",
        minHeight: "480px",
      }}
    >
      <div
        className="flex flex-col md:flex-row"
        style={{ minHeight: "480px" }}
      >
        {/* ── Left (~42%) ── */}
        <div
          className="flex flex-col justify-center"
          style={{
            width: "100%",
            paddingLeft: "clamp(24px, 5vw, 64px)",
            paddingRight: "clamp(16px, 3vw, 40px)",
            paddingTop: "40px",
            paddingBottom: "40px",
            flex: "0 0 42%",
          }}
        >
          {/* Eyebrow pill with floating hearts */}
          <div className="relative inline-block mb-4" style={{ alignSelf: "flex-start" }}>
            <span
              className="inline-block"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-ink)",
                borderRadius: "9999px",
                padding: "4px 14px",
                fontFamily: "var(--font-montserrat)",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.05em",
              }}
            >
              MADE JUST FOR YOU!
            </span>
            <span
              aria-hidden
              className="absolute"
              style={{ top: "-8px", right: "-10px", fontSize: "10px", color: "var(--color-primary)" }}
            >
              🤍
            </span>
            <span
              aria-hidden
              className="absolute"
              style={{ bottom: "-8px", left: "-8px", fontSize: "8px", color: "var(--color-primary)" }}
            >
              🤍
            </span>
          </div>

          {/* H1 */}
          <h1 style={{ lineHeight: 1.05, margin: 0 }}>
            <span
              className="block"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(26px, 3vw, 42px)",
                fontWeight: 800,
                color: "var(--color-black)",
              }}
            >
              Cute. Custom.
            </span>
            <span
              className="block"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(72px, 10vw, 120px)",
                fontWeight: 900,
                // Display coral, not blush: blush text on white is 1.7:1, below even the 3:1 for large text
                color: "var(--color-coral-display)",
                letterSpacing: "-0.03em",
                lineHeight: 0.9,
              }}
            >
              MADE
            </span>
            <span
              className="block"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(22px, 2.8vw, 38px)",
                fontWeight: 800,
                color: "var(--color-black)",
              }}
            >
              TO MAKE YOU
            </span>
            <span
              className="block"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(30px, 4vw, 52px)",
                fontWeight: 900,
                color: "var(--color-coral-display)",
              }}
            >
              SMILE!<span aria-hidden> 🤍 🤍</span>
            </span>
          </h1>

          {/* CTA */}
          <div style={{ marginTop: "28px" }}>
            {/* Hover goes to sunflower with ink text, as on btn-cta: white on blush would be 1.7:1 */}
            <Link
              href="/shop"
              className="focus-ring inline-flex items-center gap-1.5 bg-[var(--color-black)] text-white transition-colors hover:bg-[var(--color-sunflower)] hover:text-[var(--color-ink)]"
              style={{
                padding: "13px 32px",
                borderRadius: "9999px",
                fontFamily: "var(--font-montserrat)",
                fontSize: "14px",
                fontWeight: 700,
              }}
            >
              SHOP NOW <span aria-hidden>🤍</span>
            </Link>
          </div>
        </div>

        {/* ── Right (~58%) — hero image slots ── */}
        <div
          className="relative flex items-center justify-center"
          style={{
            flex: "0 0 58%",
            background: "linear-gradient(135deg, #FFF7E6, #FFF0E0)",
            overflow: "hidden",
            minHeight: "380px",
          }}
        >
          <ul className="flex items-center justify-center" style={{ gap: "20px", padding: "0 24px", margin: 0, listStyle: "none" }}>
            {products.map((p, i) => (
              <li key={p.id} style={{ marginTop: i % 2 === 0 ? "0" : "48px" }}>
                <Link
                  href={`/shop/${p.collections[0]?.handle ?? "shop"}/${p.handle}`}
                  className="focus-ring block"
                  style={{
                    width: "clamp(110px, 14vw, 170px)",
                    padding: "8px",
                    backgroundColor: "white",
                    borderRadius: "12px",
                    boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.featuredImage.url}
                    alt={p.title}
                    className="block aspect-[4/5] w-full rounded-lg object-cover"
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Floating circle badge — top right */}
          <div
            className="absolute flex flex-col items-center justify-center text-center"
            style={{
              color: "var(--color-ink)",
              top: "20px",
              right: "20px",
              width: "110px",
              height: "110px",
              borderRadius: "50%",
              backgroundColor: "var(--color-primary)",
              padding: "12px",
            }}
          >
            <span style={{ fontFamily: "var(--font-montserrat)", fontSize: "13px", fontWeight: 800, lineHeight: 1.2 }}>CUSTOM</span>
            <span style={{ fontFamily: "var(--font-montserrat)", fontSize: "11px", lineHeight: 1.2 }}>DESIGNS,</span>
            <span style={{ fontFamily: "var(--font-montserrat)", fontSize: "10px", lineHeight: 1.2 }}>NAMES, PHOTOS</span>
            <span style={{ fontFamily: "var(--font-montserrat)", fontSize: "11px", fontWeight: 700, lineHeight: 1.2 }}>&amp; MORE!</span>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}
