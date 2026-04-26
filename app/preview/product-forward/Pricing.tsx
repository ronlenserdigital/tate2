import Link from "next/link";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import s from "./styles.module.css";
import { pricing, hero } from "@/app/preview/content";

/**
 * Pricing — two cards. The monthly card (the "real product" tier) is
 * highlighted and carries a miniature dashboard-style panel inside it
 * showing live usage stats. That panel is the product showing up again
 * inside the pricing context, which is the variant's whole thesis.
 */
export function Pricing() {
  return (
    <section id="pricing" className={`${s.sectionLight} border-t border-[var(--pf-border)]`}>
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
        <div className="max-w-3xl">
          <div
            className={`${s.mono} text-[11px] uppercase tracking-[0.22em] text-[var(--pf-accent)] font-medium`}
          >
            {pricing.kicker}
          </div>
          <h2 className={`${s.h2} mt-4 text-[var(--pf-ink)]`}>{pricing.title}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-14 max-w-[960px]">
          {/* Setup card */}
          <article className="rounded-2xl bg-white border border-[var(--pf-border)] p-7 flex flex-col">
            <div className="flex items-center gap-2">
              <span
                className={`${s.mono} text-[11px] uppercase tracking-[0.18em] text-[var(--pf-ink-subtle)]`}
              >
                Setup
              </span>
              <span
                className={`${s.mono} ml-auto text-[10px] uppercase tracking-wider text-[var(--pf-ink-subtle)] px-1.5 h-5 inline-flex items-center rounded border border-[var(--pf-border)]`}
              >
                One-time
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <span className={`${s.tabular} text-5xl md:text-6xl font-bold tracking-tight text-[var(--pf-ink)] leading-none`}>
                {pricing.setup.price}
              </span>
              <span className={`${s.mono} text-[12px] text-[var(--pf-ink-muted)]`}>
                {pricing.setup.unit}
              </span>
            </div>

            <ul className="mt-8 space-y-3 text-[14px]">
              {pricing.setup.bullets.map((b) => (
                <BulletRow key={b} text={b} />
              ))}
            </ul>

            <div className="flex-1" />
            <Link
              href={hero.primaryCta.href}
              className="mt-8 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl border border-[var(--pf-border-strong)] bg-white hover:bg-[var(--pf-bg-soft)] text-[var(--pf-ink)] text-[14px] font-medium transition-colors"
            >
              Start with setup
              <ArrowRight className="w-4 h-4" />
            </Link>
          </article>

          {/* Monthly card — highlighted */}
          <article className="relative rounded-2xl bg-[var(--pf-dark)] text-white p-7 flex flex-col overflow-hidden shadow-[0_28px_60px_-20px_rgba(79,140,255,0.45),_0_0_0_1px_rgba(79,140,255,0.3)_inset]">
            {/* Ambient glow */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-60"
              style={{
                background:
                  "radial-gradient(600px 280px at 80% -10%, rgba(79,140,255,0.35), transparent 70%), radial-gradient(400px 240px at 0% 100%, rgba(123,92,255,0.25), transparent 70%)",
              }}
            />

            <div className="relative flex items-center gap-2">
              <span
                className={`${s.mono} text-[11px] uppercase tracking-[0.18em] text-white/60`}
              >
                Monthly
              </span>
              <span
                className={`${s.mono} ml-auto inline-flex items-center gap-1 h-5 px-1.5 rounded bg-[var(--pf-accent)]/20 text-[var(--pf-accent)] text-[10px] uppercase tracking-wider font-medium ring-1 ring-inset ring-[var(--pf-accent)]/30`}
              >
                <Sparkles className="w-2.5 h-2.5" />
                Everyone starts here
              </span>
            </div>

            <div className="relative mt-5 flex items-baseline gap-2">
              <span className={`${s.tabular} text-5xl md:text-6xl font-bold tracking-tight text-white leading-none`}>
                {pricing.monthly.price}
              </span>
              <span className={`${s.mono} text-[12px] text-white/60`}>{pricing.monthly.unit}</span>
            </div>

            {/* Mini product panel — live usage */}
            <div className="relative mt-6 rounded-lg bg-white/[0.04] border border-white/[0.08] p-3">
              <div className="flex items-center gap-2 mb-2.5">
                <span
                  className={`${s.mono} text-[10px] uppercase tracking-wider text-white/60`}
                >
                  This month&apos;s campaign
                </span>
                <span
                  className={`${s.mono} ml-auto text-[10px] text-[var(--pf-green)] inline-flex items-center gap-1`}
                >
                  <span className={s.pulseDot} />
                  Active · Day 14
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <UsageStat label="Sent" current="148" cap="200" />
                <UsageStat label="Replied" current="51" cap="" />
                <UsageStat label="Booked" current="7" cap="" good />
              </div>
              <div className="mt-3 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[var(--pf-accent)] to-[var(--pf-violet)]"
                  style={{ width: "74%" }}
                />
              </div>
            </div>

            <ul className="relative mt-6 space-y-3 text-[14px]">
              {pricing.monthly.bullets.map((b) => (
                <BulletRow key={b} text={b} dark />
              ))}
            </ul>

            <div className="flex-1" />
            <Link
              href={hero.primaryCta.href}
              className="relative mt-8 group inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-[var(--pf-accent)] hover:bg-[var(--pf-accent-hover)] text-white text-[14px] font-semibold shadow-[0_1px_0_0_rgba(255,255,255,0.25)_inset,0_8px_20px_-4px_rgba(79,140,255,0.5)]"
            >
              {hero.primaryCta.label}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </article>
        </div>

        <p
          className={`${s.mono} mt-10 text-[12px] text-[var(--pf-ink-muted)] max-w-[72ch] leading-relaxed`}
        >
          {pricing.note}
        </p>
      </div>
    </section>
  );
}

function BulletRow({ text, dark }: { text: string; dark?: boolean }) {
  return (
    <li className="flex items-start gap-2.5">
      <span
        className={`mt-[3px] w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
          dark ? "bg-[var(--pf-accent)]/20 text-[var(--pf-accent)]" : "bg-[var(--pf-accent-soft)] text-[var(--pf-accent)]"
        }`}
      >
        <Check className="w-2.5 h-2.5" strokeWidth={3} />
      </span>
      <span
        className={`leading-relaxed ${dark ? "text-white/85" : "text-[var(--pf-ink-muted)]"}`}
      >
        {text}
      </span>
    </li>
  );
}

function UsageStat({
  label,
  current,
  cap,
  good,
}: {
  label: string;
  current: string;
  cap?: string;
  good?: boolean;
}) {
  return (
    <div>
      <div
        className={`${s.mono} text-[9px] uppercase tracking-wider text-white/50`}
      >
        {label}
      </div>
      <div className={`${s.tabular} mt-0.5 flex items-baseline gap-1`}>
        <span
          className={`text-[16px] font-semibold ${
            good ? "text-[var(--pf-green)]" : "text-white"
          }`}
        >
          {current}
        </span>
        {cap ? (
          <span className={`${s.mono} text-[10px] text-white/40`}>/ {cap}</span>
        ) : null}
      </div>
    </div>
  );
}
