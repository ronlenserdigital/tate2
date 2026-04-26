import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import s from "./styles.module.css";
import { brand, hero } from "@/app/preview/content";

/**
 * Product-Forward nav — light, glassy, edge-to-edge, but anchored in
 * the product register: a monogram mark with a "live · reactivating"
 * status pill that reinforces "this is a tool, not a brochure."
 *
 * Kept light so the dramatic drop into the dark product mock below
 * does the heavy lifting.
 */
export function Nav() {
  const links = [
    { label: "How it works", href: "#how" },
    { label: "Pricing", href: "#pricing" },
    { label: "Compliance", href: "#compliance" },
    { label: "About", href: "#about" },
  ];

  return (
    <nav className="sticky top-11 z-40 border-b border-[var(--pf-border)] bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-[1400px] px-6 h-16 flex items-center gap-8">
        <Link href="/preview/product-forward" className="flex items-center gap-2.5 group">
          <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--pf-accent)] to-[var(--pf-violet)] flex items-center justify-center shadow-sm shadow-[var(--pf-accent-glow)]">
            <Zap className="w-4 h-4 text-white" strokeWidth={2.5} fill="white" />
          </div>
          <span className="font-semibold tracking-tight text-[17px] text-[var(--pf-ink)]">
            {brand.name}
          </span>
          <span
            className={`${s.mono} hidden md:inline-flex items-center gap-1.5 ml-2 text-[10px] text-[var(--pf-ink-muted)] uppercase tracking-wider`}
          >
            <span className={s.pulseDot} />
            Live · 127 threads
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-7 text-sm text-[var(--pf-ink-muted)]">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hover:text-[var(--pf-ink)] transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <Link
            href="/sign-in"
            className="hidden sm:inline text-sm text-[var(--pf-ink-muted)] hover:text-[var(--pf-ink)]"
          >
            Sign in
          </Link>
          <Link
            href={hero.primaryCta.href}
            className="group inline-flex items-center gap-1.5 h-9 pl-4 pr-3.5 rounded-lg bg-[var(--pf-dark)] text-white text-sm font-medium hover:bg-[var(--pf-dark-raised)] transition-colors shadow-[0_1px_0_0_rgba(255,255,255,0.08)_inset,0_1px_2px_0_rgba(10,15,31,0.2)]"
          >
            {hero.primaryCta.label}
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
