import { ChevronDown } from "lucide-react";
import s from "./styles.module.css";
import { objections } from "@/app/preview/content";

/**
 * Objections — native <details> accordion. Left rail shows the kicker
 * in a mono label; the right rail holds the Q&A. Clean, product-ish,
 * zero client JS from us.
 */
export function Objections() {
  return (
    <section id="compliance" className={`${s.sectionLight} border-t border-[var(--pf-border)]`}>
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
        <div className="grid lg:grid-cols-[300px_1fr] gap-10 lg:gap-16">
          <aside>
            <div
              className={`${s.mono} text-[11px] uppercase tracking-[0.22em] text-[var(--pf-accent)] font-medium`}
            >
              {objections.kicker}
            </div>
            <h2 className={`${s.h2} mt-4 text-[var(--pf-ink)] max-w-[15ch]`}>
              Every reasonable question, answered.
            </h2>
            <div
              className={`${s.mono} mt-6 text-[11px] text-[var(--pf-ink-subtle)] uppercase tracking-wider`}
            >
              {objections.items.length} items · click to expand
            </div>
          </aside>

          <div className={`${s.accordion} divide-y divide-[var(--pf-border)] border-y border-[var(--pf-border)]`}>
            {objections.items.map((o, i) => (
              <details key={o.q} className="group" open={i === 0}>
                <summary
                  className="list-none cursor-pointer py-5 flex items-start gap-4 focus:outline-none"
                >
                  <span
                    className={`${s.mono} ${s.tabular} text-[12px] text-[var(--pf-ink-subtle)] uppercase tracking-wider w-8 pt-0.5`}
                  >
                    0{i + 1}
                  </span>
                  <h3 className="flex-1 text-[17px] md:text-[19px] leading-snug tracking-tight text-[var(--pf-ink)] font-medium">
                    {o.q}
                  </h3>
                  <ChevronDown
                    className={`${s.chev} w-4 h-4 text-[var(--pf-ink-subtle)] mt-1.5`}
                  />
                </summary>
                <div className="pb-6 pl-12 pr-8 max-w-[76ch]">
                  <p className="text-[15px] leading-relaxed text-[var(--pf-ink-muted)]">
                    {o.a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
