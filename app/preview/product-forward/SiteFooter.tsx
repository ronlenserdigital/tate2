import Link from "next/link";
import { Zap } from "lucide-react";
import s from "./styles.module.css";
import { brand, footer } from "@/app/preview/content";

/**
 * Footer — dark surface so the whole product register carries all the
 * way to the edge of the page. Columns-of-links + bottom line, plus a
 * small "system status" chip on the right that keeps the tool
 * metaphor alive even here.
 */
export function SiteFooter() {
  return (
    <footer className={`${s.sectionDark} border-t border-[var(--pf-border-dark)]`}>
      <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-10">
        <div className="grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,2fr)] gap-10">
          <div>
            <Link href="/preview/product-forward" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--pf-accent)] to-[var(--pf-violet)] flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" fill="white" strokeWidth={2.5} />
              </div>
              <span className="font-semibold tracking-tight text-[17px] text-white">
                {brand.name}
              </span>
            </Link>
            <p
              className={`${s.mono} mt-5 text-[11px] text-[var(--pf-ink-on-dark-subtle)] uppercase tracking-wider`}
            >
              {brand.tagline}
            </p>
            <p
              className={`${s.mono} mt-1.5 text-[11px] text-[var(--pf-ink-on-dark-subtle)] uppercase tracking-wider`}
            >
              {brand.established} · {brand.location}
            </p>

            {/* System status chip */}
            <div className="mt-6 inline-flex items-center gap-2 px-2.5 h-7 rounded-md bg-white/[0.04] border border-white/[0.08]">
              <span className={s.pulseDot} />
              <span
                className={`${s.mono} text-[10px] uppercase tracking-wider text-white/70`}
              >
                All systems normal
              </span>
              <span
                className={`${s.mono} text-[10px] text-[var(--pf-ink-on-dark-subtle)]`}
              >
                · 99.98%
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <div
                  className={`${s.mono} text-[11px] uppercase tracking-[0.18em] text-white/70 font-medium`}
                >
                  {col.title}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[13px] text-[var(--pf-ink-on-dark-muted)] hover:text-white transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={`${s.rulerDark} mt-14`} />
        <div
          className={`${s.mono} mt-5 flex flex-wrap items-center gap-3 text-[11px] text-[var(--pf-ink-on-dark-subtle)]`}
        >
          <span>{footer.bottom}</span>
          <span className="ml-auto inline-flex items-center gap-2">
            <span className="uppercase tracking-wider">Built in Brooklyn</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span className="uppercase tracking-wider">v2026.04</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
