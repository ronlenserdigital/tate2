import { Wrench, Wind, Zap, Home } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import s from "./styles.module.css";
import { builtFor } from "@/app/preview/content";

/**
 * BuiltFor — four trades as a tile grid. Each card carries a tiny
 * product-register detail: a "last-campaign metric" style chip and
 * a UI-looking filter pill. Keeps the section feeling like a
 * segmented view inside a real tool.
 */
export function BuiltFor() {
  const icons: LucideIcon[] = [Wrench, Wind, Zap, Home];
  const metrics = [
    { ticket: "$680", rate: "34%" },
    { ticket: "$1,400", rate: "29%" },
    { ticket: "$900", rate: "31%" },
    { ticket: "$2,200", rate: "22%" },
  ];

  return (
    <section className={`${s.sectionLight} border-t border-[var(--pf-border)]`}>
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
        <div className="max-w-3xl">
          <div
            className={`${s.mono} text-[11px] uppercase tracking-[0.22em] text-[var(--pf-accent)] font-medium`}
          >
            {builtFor.kicker}
          </div>
          <h2 className={`${s.h2} mt-4 text-[var(--pf-ink)]`}>{builtFor.title}</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4 mt-14">
          {builtFor.items.map((item, i) => {
            const Icon = icons[i] ?? Wrench;
            const met = metrics[i] ?? metrics[0];
            return (
              <article
                key={item.title}
                className="group relative rounded-2xl bg-white border border-[var(--pf-border)] p-5 hover:border-[var(--pf-accent)]/40 hover:shadow-[0_12px_40px_-12px_rgba(79,140,255,0.35)] transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--pf-bg-soft)] border border-[var(--pf-border)] flex items-center justify-center text-[var(--pf-ink)] group-hover:text-[var(--pf-accent)] transition-colors">
                    <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                  </div>
                  <span
                    className={`${s.mono} text-[10px] uppercase tracking-wider text-[var(--pf-ink-subtle)]`}
                  >
                    Segment
                  </span>
                </div>

                <h3 className={`${s.h3} mt-5 text-[var(--pf-ink)]`}>{item.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--pf-ink-muted)]">
                  {item.body}
                </p>

                {/* Mini stat row — looks like a filter/segment view */}
                <div className="mt-5 pt-4 border-t border-[var(--pf-border)] flex items-center gap-3">
                  <MiniStat label="Avg ticket" value={met.ticket} />
                  <MiniStat label="Reply rate" value={met.rate} />
                  <span
                    className={`${s.mono} ml-auto inline-flex items-center gap-1 text-[10px] text-[var(--pf-ink-subtle)]`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--pf-green)]" />
                    Active
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div
        className={`${s.mono} text-[9px] uppercase tracking-wider text-[var(--pf-ink-subtle)]`}
      >
        {label}
      </div>
      <div
        className={`${s.tabular} text-[14px] font-semibold tracking-tight text-[var(--pf-ink)]`}
      >
        {value}
      </div>
    </div>
  );
}
