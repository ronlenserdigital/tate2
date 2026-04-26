import { TrendingUp, ArrowDownRight } from "lucide-react";
import s from "./styles.module.css";
import { numbers } from "@/app/preview/content";

/**
 * Numbers — a stat grid embedded in a dashboard-style context.
 *
 * Dark section. On the left, the four stats rendered as a real
 * "Campaign analytics" card with a funnel visualization showing
 * the journey from 1,200 contacts → 34% reply → 11% book → ~45 jobs.
 * On the right, the copy.
 *
 * The point: numbers presented as if you're already looking at a
 * report inside Revive.
 */
export function Numbers() {
  const stats = numbers.stats;
  // Funnel percentages (relative widths)
  const funnel = [
    { stage: "Contacts", valueLabel: stats[0].value, sub: stats[0].label, w: 100, hue: "var(--pf-accent)" },
    { stage: "Replied",  valueLabel: stats[1].value, sub: stats[1].label, w: 58,  hue: "var(--pf-violet)" },
    { stage: "Engaged",  valueLabel: stats[2].value, sub: stats[2].label, w: 28,  hue: "#A78BFA" },
    { stage: "Booked",   valueLabel: stats[3].value, sub: stats[3].label, w: 14,  hue: "var(--pf-green)" },
  ];

  return (
    <section className={`${s.sectionDark} relative border-y border-[var(--pf-border-dark)]`}>
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
        <div className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
          {/* Analytics card */}
          <div className={`${s.mockShell} p-5 md:p-6`}>
            {/* Header */}
            <div className="flex items-baseline gap-3 pb-4 border-b border-white/[0.06]">
              <h3 className="text-white text-[15px] font-semibold tracking-tight">
                Campaign · Ocean Plumbing · Q1
              </h3>
              <span
                className={`${s.mono} text-[10px] uppercase tracking-wider text-[var(--pf-ink-on-dark-subtle)]`}
              >
                14 days active
              </span>
              <div className="ml-auto flex gap-1.5">
                <MiniPill label="7d" />
                <MiniPill label="14d" active />
                <MiniPill label="30d" />
              </div>
            </div>

            {/* Top stat row */}
            <div className="grid grid-cols-4 gap-3 mt-5">
              {stats.map((st, i) => (
                <StatCell
                  key={st.label}
                  value={st.value}
                  label={st.label}
                  highlight={i === 3}
                />
              ))}
            </div>

            {/* Funnel */}
            <div className="mt-6">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-3.5 h-3.5 text-[var(--pf-accent)]" />
                <span
                  className={`${s.mono} text-[10px] uppercase tracking-wider text-[var(--pf-ink-on-dark-muted)]`}
                >
                  Conversion funnel
                </span>
                <span
                  className={`${s.mono} ml-auto text-[10px] text-[var(--pf-green)] inline-flex items-center gap-1`}
                >
                  <ArrowDownRight className="w-3 h-3 rotate-180" />
                  +12% vs baseline
                </span>
              </div>
              <div className="space-y-2.5">
                {funnel.map((f, idx) => (
                  <div
                    key={f.stage}
                    className="grid grid-cols-[92px_1fr_auto] items-center gap-3"
                  >
                    <span
                      className={`${s.mono} text-[11px] text-[var(--pf-ink-on-dark-muted)] uppercase tracking-wider`}
                    >
                      {idx + 1}. {f.stage}
                    </span>
                    <div className="relative h-7 rounded-md bg-white/[0.04] overflow-hidden">
                      <div
                        className="h-full rounded-md relative"
                        style={{
                          width: `${f.w}%`,
                          background: `linear-gradient(90deg, ${f.hue}, ${f.hue}AA)`,
                          boxShadow: `0 0 24px -4px ${f.hue}`,
                        }}
                      >
                        <div className="absolute inset-0 rounded-md ring-1 ring-inset ring-white/10" />
                        <div className="absolute inset-y-0 right-2 flex items-center text-white text-[11px] font-semibold">
                          {f.valueLabel}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`${s.mono} ${s.tabular} text-[10px] text-[var(--pf-ink-on-dark-subtle)] w-10 text-right`}
                    >
                      {f.w}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footnote inside the card */}
            <div
              className={`mt-5 pt-4 border-t border-white/[0.06] ${s.mono} text-[10.5px] text-[var(--pf-ink-on-dark-subtle)] leading-relaxed`}
            >
              {numbers.footnote}
            </div>
          </div>

          {/* Section copy */}
          <div>
            <div
              className={`${s.mono} text-[11px] uppercase tracking-[0.22em] text-[var(--pf-accent)] font-medium`}
            >
              {numbers.kicker}
            </div>
            <h2 className={`${s.h2} mt-4 text-white max-w-[18ch]`}>{numbers.title}</h2>

            {/* Key metrics restated as big numbers */}
            <dl className="mt-10 space-y-5">
              {stats.map((st, i) => (
                <div
                  key={st.label}
                  className="flex items-end gap-4 pb-5 border-b border-white/[0.06] last:border-b-0"
                >
                  <span
                    className={`${s.mono} text-[11px] text-[var(--pf-ink-on-dark-subtle)] uppercase tracking-wider w-6 pb-2`}
                  >
                    0{i + 1}
                  </span>
                  <dt
                    className={`${s.tabular} text-white text-4xl md:text-5xl font-bold tracking-tight leading-none`}
                  >
                    {st.value}
                  </dt>
                  <dd className="text-[13px] leading-snug text-[var(--pf-ink-on-dark-muted)] pb-1.5 flex-1">
                    {st.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCell({
  value,
  label,
  highlight,
}: {
  value: string;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-lg px-3 py-2.5 border ${
        highlight
          ? "bg-[var(--pf-accent)]/10 border-[var(--pf-accent)]/30"
          : "bg-white/[0.02] border-white/[0.05]"
      }`}
    >
      <div
        className={`${s.tabular} text-xl md:text-2xl font-semibold tracking-tight ${
          highlight ? "text-[var(--pf-accent)]" : "text-white"
        }`}
      >
        {value}
      </div>
      <div
        className={`${s.mono} mt-0.5 text-[10px] uppercase tracking-wider text-[var(--pf-ink-on-dark-subtle)] leading-tight`}
      >
        {label}
      </div>
    </div>
  );
}

function MiniPill({ label, active }: { label: string; active?: boolean }) {
  return (
    <span
      className={`${s.mono} inline-flex items-center h-6 px-2 rounded-md text-[10px] uppercase tracking-wider ${
        active ? "bg-white/[0.08] text-white" : "text-white/50 hover:bg-white/[0.04]"
      }`}
    >
      {label}
    </span>
  );
}
