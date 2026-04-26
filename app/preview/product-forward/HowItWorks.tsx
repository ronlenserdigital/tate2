import {
  CheckCircle2,
  FileSpreadsheet,
  Mic2,
  Check,
  MessageSquare,
  Sparkles,
  Phone,
  Edit3,
} from "lucide-react";
import s from "./styles.module.css";
import { howItWorks } from "@/app/preview/content";

/**
 * HowItWorks — each step gets a tiny UI card that shows what that
 * step looks like inside the app. This is where the product-forward
 * thesis scales out from the hero: the product keeps showing up.
 *
 * The cards share a dark mini-chrome so the whole section reads as
 * "four moments inside the tool."
 */
export function HowItWorks() {
  const renderers = [UploadCard, VoiceCard, ApprovalCard, NotifyCard];

  return (
    <section id="how" className={`${s.sectionLight} relative border-t border-[var(--pf-border)]`}>
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
        <div className="max-w-3xl">
          <div
            className={`${s.mono} text-[11px] uppercase tracking-[0.22em] text-[var(--pf-accent)] font-medium`}
          >
            {howItWorks.kicker}
          </div>
          <h2 className={`${s.h2} mt-4 text-[var(--pf-ink)]`}>{howItWorks.title}</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4 mt-14">
          {howItWorks.steps.map((step, i) => {
            const Mock = renderers[i] ?? UploadCard;
            return (
              <article
                key={step.n}
                className="rounded-2xl bg-[var(--pf-bg-soft)] border border-[var(--pf-border)] p-5 flex flex-col gap-5"
              >
                {/* Header row */}
                <div className="flex items-baseline gap-3">
                  <span
                    className={`${s.mono} ${s.tabular} text-[13px] text-[var(--pf-accent)] font-semibold`}
                  >
                    {step.n}
                  </span>
                  <div className="h-px flex-1 bg-[var(--pf-border)]" />
                  <span
                    className={`${s.mono} text-[10px] uppercase tracking-wider text-[var(--pf-ink-subtle)]`}
                  >
                    Step {i + 1} of 4
                  </span>
                </div>

                {/* Mini product preview */}
                <div className="aspect-[4/3] w-full">
                  <Mock />
                </div>

                {/* Text */}
                <div className="min-h-[160px]">
                  <h3 className={`${s.h3} text-[var(--pf-ink)]`}>{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--pf-ink-muted)]">
                    {step.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Mini UI cards ───────────────────────────────────── */

function UploadCard() {
  const rows = [
    { name: "Maria Rodriguez", phone: "+1 (718) 555-0142", served: "Mar 2021", job: "Water heater" },
    { name: "Derrick Okafor", phone: "+1 (718) 555-0187", served: "Jul 2022", job: "Drain clean" },
    { name: "Annie Chen", phone: "+1 (718) 555-0108", served: "Feb 2023", job: "Repipe" },
    { name: "Javier Morales", phone: "+1 (917) 555-0194", served: "Sep 2020", job: "Heater" },
  ];
  return (
    <div className={`${s.miniCard} p-3 h-full flex flex-col`}>
      <div className="flex items-center gap-2 mb-2.5">
        <FileSpreadsheet className="w-3.5 h-3.5 text-[var(--pf-accent)]" />
        <span className={`${s.mono} text-[10px] text-white/80`}>customers_2019_2024.csv</span>
        <span
          className={`${s.mono} ml-auto text-[10px] text-[var(--pf-green)] inline-flex items-center gap-1`}
        >
          <CheckCircle2 className="w-3 h-3" /> Imported
        </span>
      </div>
      <div className="rounded-md bg-black/20 overflow-hidden border border-white/[0.05] flex-1">
        <div
          className={`${s.mono} grid grid-cols-[1fr_64px_64px] gap-2 px-2.5 py-1.5 text-[9px] uppercase tracking-wider text-white/40 border-b border-white/[0.05] bg-white/[0.02]`}
        >
          <span>Name</span>
          <span className="text-right">Served</span>
          <span className="text-right">Job</span>
        </div>
        {rows.map((r, idx) => (
          <div
            key={r.name}
            className={`grid grid-cols-[1fr_64px_64px] gap-2 px-2.5 py-1.5 text-[10px] border-b border-white/[0.04] last:border-b-0 ${
              idx === 1 ? "bg-[var(--pf-accent)]/5" : ""
            }`}
          >
            <div className="min-w-0">
              <div className="text-white/90 truncate">{r.name}</div>
              <div className={`${s.mono} text-[9px] text-white/40 truncate`}>{r.phone}</div>
            </div>
            <span className={`${s.mono} text-right text-white/60`}>{r.served}</span>
            <span className={`${s.mono} text-right text-white/60 truncate`}>{r.job}</span>
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex items-center gap-2">
        <div className="flex-1 h-1 rounded-full bg-white/[0.06] overflow-hidden">
          <div className="h-full w-[86%] bg-[var(--pf-accent)] rounded-full" />
        </div>
        <span className={`${s.mono} text-[9px] text-white/60`}>1,074 / 1,248</span>
      </div>
    </div>
  );
}

function VoiceCard() {
  return (
    <div className={`${s.miniCard} p-3 h-full flex flex-col`}>
      <div className="flex items-center gap-2 mb-2.5">
        <Mic2 className="w-3.5 h-3.5 text-[var(--pf-accent)]" />
        <span className={`${s.mono} text-[10px] text-white/80`}>Voice profile · Miguel</span>
        <span
          className={`${s.mono} ml-auto text-[10px] text-[var(--pf-green)] inline-flex items-center gap-1`}
        >
          <span className={s.pulseDot} />
          3 samples ready
        </span>
      </div>

      <div className="grid gap-1.5 mb-2.5">
        <VoiceSlider label="Formality" value={30} leftLabel="Loose" rightLabel="Buttoned" />
        <VoiceSlider label="Length" value={22} leftLabel="Short" rightLabel="Detailed" />
        <VoiceSlider label="Warmth" value={72} leftLabel="Plain" rightLabel="Friendly" />
      </div>

      <div className="rounded-md bg-black/20 border border-white/[0.05] p-2.5 flex-1">
        <div
          className={`${s.mono} text-[9px] uppercase tracking-wider text-white/40 mb-1`}
        >
          Sample · v3
        </div>
        <p className="text-[10.5px] leading-relaxed text-white/80">
          &ldquo;Hey Maria, it&apos;s Miguel at Ocean Plumbing — we swapped your heater
          back in &apos;21. How&apos;s it holding up? Worth a 5-min flush while I&apos;m
          in the area.&rdquo;
        </p>
        <div className="mt-2 flex items-center gap-1.5">
          <span
            className={`${s.mono} text-[9px] text-[var(--pf-green)] inline-flex items-center gap-1`}
          >
            <Check className="w-2.5 h-2.5" strokeWidth={3} /> Approved by Miguel
          </span>
          <span className={`${s.mono} text-[9px] text-white/30 ml-auto`}>10:42 AM</span>
        </div>
      </div>
    </div>
  );
}

function VoiceSlider({
  label,
  value,
  leftLabel,
  rightLabel,
}: {
  label: string;
  value: number;
  leftLabel: string;
  rightLabel: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-0.5">
        <span className={`${s.mono} text-[9px] uppercase tracking-wider text-white/60`}>
          {label}
        </span>
        <span className={`${s.mono} text-[9px] text-white/40`}>
          {leftLabel} / {rightLabel}
        </span>
      </div>
      <div className="relative h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-[var(--pf-accent)] to-[var(--pf-violet)] rounded-full"
          style={{ width: `${value}%` }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow ring-1 ring-black/20"
          style={{ left: `calc(${value}% - 5px)` }}
        />
      </div>
    </div>
  );
}

function ApprovalCard() {
  return (
    <div className={`${s.miniCard} p-3 h-full flex flex-col`}>
      <div className="flex items-center gap-2 mb-2.5">
        <MessageSquare className="w-3.5 h-3.5 text-[var(--pf-accent)]" />
        <span className={`${s.mono} text-[10px] text-white/80`}>Review queue · 3 of 20</span>
        <span
          className={`${s.mono} ml-auto text-[10px] text-[var(--pf-amber)] inline-flex items-center gap-1 px-1.5 h-4 rounded bg-[var(--pf-amber-soft)]`}
        >
          Pending
        </span>
      </div>

      <div className="mb-2 px-2 py-1.5 rounded-md bg-white/[0.03] border border-white/[0.05]">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#7B5CFF] to-[#4F8CFF] flex items-center justify-center text-[9px] text-white font-semibold">
            MR
          </div>
          <span className="text-[10.5px] text-white/85 font-medium">Maria Rodriguez</span>
          <span className={`${s.mono} text-[9px] text-white/30 ml-auto`}>2m ago</span>
        </div>
      </div>

      <div
        className={`${s.bubbleDraft} rounded-lg p-2.5 text-[10.5px] leading-relaxed text-white/90 flex-1 flex flex-col`}
      >
        <div className="flex items-center gap-1 mb-1.5">
          <Sparkles className="w-2.5 h-2.5 text-[var(--pf-accent)]" />
          <span
            className={`${s.mono} text-[9px] text-[var(--pf-accent)] uppercase tracking-wider`}
          >
            AI drafted
          </span>
        </div>
        <p className="flex-1">
          Thursday 3pm works. I&apos;ll bring a T&amp;P valve just in case — no charge
          if we don&apos;t need it. Text when I&apos;m 10 min out. — Miguel
        </p>
        <div className="mt-2 flex items-center gap-1.5">
          <button className="inline-flex items-center gap-1 h-6 px-2 rounded-md bg-[var(--pf-accent)] text-white text-[10px] font-medium">
            <Check className="w-2.5 h-2.5" strokeWidth={3} /> Approve
          </button>
          <button className="inline-flex items-center gap-1 h-6 px-2 rounded-md border border-white/10 text-white/70 text-[10px]">
            <Edit3 className="w-2.5 h-2.5" /> Edit
          </button>
          <div className="ml-auto flex gap-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--pf-accent)]" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    </div>
  );
}

function NotifyCard() {
  return (
    <div className="h-full relative flex items-center justify-center bg-gradient-to-br from-[#0d1323] to-[#060a15] rounded-xl overflow-hidden">
      {/* soft dotted wallpaper */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)",
          backgroundSize: "10px 10px",
        }}
      />

      {/* phone frame */}
      <div className="relative w-[168px] h-[92%] my-auto rounded-[24px] bg-[#000] border border-white/[0.1] shadow-2xl overflow-hidden p-1.5">
        <div className="w-full h-full rounded-[18px] bg-gradient-to-b from-[#1a1f35] to-[#0a0f1f] relative overflow-hidden">
          {/* status bar */}
          <div className={`${s.mono} px-3 pt-2 flex items-center justify-between text-[8px] text-white/70`}>
            <span>9:42</span>
            <div className="flex items-center gap-0.5">
              <span className="w-1 h-1 rounded-full bg-white/60" />
              <span className="w-1 h-1 rounded-full bg-white/60" />
              <span className="w-1 h-1 rounded-full bg-white/60" />
              <span className="w-1 h-1 rounded-full bg-white/30" />
            </div>
          </div>

          {/* notification */}
          <div className="mt-4 mx-2 rounded-xl bg-white/[0.14] backdrop-blur border border-white/[0.18] p-2.5 shadow-lg">
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-4 h-4 rounded-[5px] bg-gradient-to-br from-[var(--pf-accent)] to-[var(--pf-violet)] flex items-center justify-center">
                <Phone className="w-2 h-2 text-white" fill="white" />
              </div>
              <span className={`${s.mono} text-[8px] text-white/80 uppercase tracking-wider`}>
                Revive
              </span>
              <span className={`${s.mono} text-[8px] text-white/50 ml-auto`}>now</span>
            </div>
            <div className="text-[10px] text-white font-semibold leading-snug">
              Maria wants to book
            </div>
            <p className="mt-0.5 text-[9px] leading-snug text-white/80">
              Thursday 3pm. Water heater flush + T&amp;P valve check. Call 718-555-0142.
            </p>
          </div>

          {/* second fainter */}
          <div className="mt-2 mx-2 rounded-xl bg-white/[0.06] backdrop-blur border border-white/[0.08] p-2 opacity-70">
            <div className="flex items-center gap-1.5">
              <span className={`${s.mono} text-[8px] text-white/60`}>Revive</span>
              <span className={`${s.mono} text-[8px] text-white/40 ml-auto`}>2m</span>
            </div>
            <div className="text-[9px] text-white/80 leading-snug">
              Derrick replied. AI handling — no action.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
