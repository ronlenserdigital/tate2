import Link from "next/link";
import { ArrowRight, Sparkles, Check } from "lucide-react";
import s from "./styles.module.css";
import { finalCta } from "@/app/preview/content";
import { DashboardPeek } from "./DashboardMock";

/**
 * Final CTA — dark surface, big headline on the left, one more peek
 * of the product on the right. Reinforces the whole point of the
 * variant at the last moment before the visitor commits or bounces.
 */
export function FinalCta() {
  return (
    <section className={`${s.sectionDark} relative border-t border-[var(--pf-border-dark)]`}>
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-10 lg:gap-14 items-center">
          <div>
            <div
              className={`${s.mono} inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[var(--pf-accent)] font-medium`}
            >
              <Sparkles className="w-3 h-3" />
              One-click away
            </div>
            <h2 className={`${s.h2} mt-4 text-white max-w-[20ch]`}>{finalCta.headline}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-[var(--pf-ink-on-dark-muted)] max-w-[60ch]">
              {finalCta.sub}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={finalCta.primary.href}
                className="group inline-flex items-center gap-2 h-12 pl-5 pr-4 rounded-xl bg-[var(--pf-accent)] hover:bg-[var(--pf-accent-hover)] text-white text-[15px] font-semibold shadow-[0_1px_0_0_rgba(255,255,255,0.25)_inset,0_12px_28px_-8px_rgba(79,140,255,0.5)]"
              >
                {finalCta.primary.label}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={finalCta.secondary.href}
                className="inline-flex items-center gap-2 h-12 px-4 rounded-xl border border-white/[0.12] text-white/90 hover:bg-white/[0.04] text-[15px] font-medium"
              >
                {finalCta.secondary.label}
              </Link>
            </div>

            {/* Reassurance checklist */}
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-2 max-w-[600px]">
              {[
                "15-minute walkthrough",
                "No credit card to start",
                "Cancel any time",
              ].map((t) => (
                <li
                  key={t}
                  className={`${s.mono} inline-flex items-center gap-2 text-[11px] text-[var(--pf-ink-on-dark-muted)]`}
                >
                  <span className="w-4 h-4 rounded-full bg-[var(--pf-green)]/20 text-[var(--pf-green)] flex items-center justify-center">
                    <Check className="w-2.5 h-2.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden lg:block">
            <div
              aria-hidden
              className="absolute -inset-12 opacity-60"
              style={{
                background:
                  "radial-gradient(400px 280px at 50% 50%, rgba(79,140,255,0.4), transparent 70%)",
                filter: "blur(30px)",
              }}
            />
            <div className="relative">
              <DashboardPeek />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
