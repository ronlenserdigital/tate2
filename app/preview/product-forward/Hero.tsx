import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import s from "./styles.module.css";
import { hero } from "@/app/preview/content";
import { DashboardMock, AnnotationOverlay } from "./DashboardMock";

/**
 * Hero — the show-don't-tell core of the Product-Forward variant.
 *
 * Tight marketing surface: eyebrow, massive display headline, compact
 * sub, two CTAs, trust strip. Then a dramatic drop into the dark
 * product mock framed by a soft accent glow and four annotation
 * callouts that orient a first-time visitor inside the UI.
 */
export function Hero() {
  return (
    <section className={`${s.heroCanvas} relative overflow-hidden`}>
      <div className={`absolute inset-0 ${s.gridFade} hidden md:block`} aria-hidden />

      <div className="relative mx-auto max-w-[1400px] px-6 pt-16 md:pt-24 pb-0">
        {/* Eyebrow */}
        <div className="flex justify-center">
          <div
            className={`${s.mono} inline-flex items-center gap-2 h-7 pl-1.5 pr-3 rounded-full bg-white border border-[var(--pf-border)] text-[11px] text-[var(--pf-ink-muted)] shadow-sm`}
          >
            <span className="inline-flex items-center gap-1 h-5 px-1.5 rounded-full bg-[var(--pf-accent-soft)] text-[var(--pf-accent)] text-[10px] font-medium uppercase tracking-wider">
              <Sparkles className="w-2.5 h-2.5" />
              New
            </span>
            <span className="uppercase tracking-wider">
              {hero.eyebrow}
            </span>
          </div>
        </div>

        {/* Headline */}
        <h1 className={`${s.display} mt-7 text-center max-w-[16ch] mx-auto text-[var(--pf-ink)]`}>
          {hero.headline}
        </h1>

        {/* Sub */}
        <p className="mt-5 mx-auto max-w-[58ch] text-center text-[17px] md:text-[19px] leading-relaxed text-[var(--pf-ink-muted)]">
          {hero.sub}
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={hero.primaryCta.href}
            className="group inline-flex items-center gap-2 h-11 pl-5 pr-4 rounded-xl bg-[var(--pf-dark)] hover:bg-[var(--pf-dark-raised)] text-white text-[15px] font-medium shadow-[0_1px_0_0_rgba(255,255,255,0.12)_inset,0_8px_20px_-6px_rgba(10,15,31,0.3)] transition-colors"
          >
            {hero.primaryCta.label}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href={hero.secondaryCta.href}
            className="inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-[var(--pf-border)] bg-white hover:bg-[var(--pf-bg-soft)] text-[15px] font-medium text-[var(--pf-ink)] transition-colors"
          >
            {hero.secondaryCta.label}
          </Link>
        </div>

        {/* Trust strip */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[var(--pf-green)]" />
          <span
            className={`${s.mono} text-[11px] md:text-[12px] text-[var(--pf-ink-subtle)] text-center max-w-[70ch]`}
          >
            {hero.trustLine}
          </span>
        </div>

        {/* Dashboard mock — the centerpiece */}
        <div className="relative mt-14 md:mt-20 mx-auto max-w-[1180px]">
          <div className={`${s.mockGlow} hidden md:block`} aria-hidden />
          <div className="relative">
            <AnnotationOverlay />
            <DashboardMock />
          </div>

          {/* Meta strip below the mock */}
          <div className="relative flex items-center justify-center gap-5 mt-5">
            <MetaChip label="Live inbox" />
            <div className="w-1 h-1 rounded-full bg-[var(--pf-ink-faint)]" />
            <MetaChip label="Your voice, your numbers" />
            <div className="w-1 h-1 rounded-full bg-[var(--pf-ink-faint)]" />
            <MetaChip label="You approve before send" />
          </div>
        </div>

        {/* A subtle bottom fade to the next section */}
        <div className="h-20 md:h-28" />
      </div>
    </section>
  );
}

function MetaChip({ label }: { label: string }) {
  return (
    <span
      className={`${s.mono} text-[10px] uppercase tracking-[0.14em] text-[var(--pf-ink-subtle)]`}
    >
      {label}
    </span>
  );
}
