import {
  Inbox,
  Send,
  Users,
  BarChart3,
  Settings,
  Search,
  Filter,
  Lock,
  Sparkles,
  Check,
  Edit3,
  RotateCcw,
  Paperclip,
  CheckCheck,
  Phone,
  MoreHorizontal,
  ChevronRight,
} from "lucide-react";
import s from "./styles.module.css";

/**
 * The centerpiece of the Product-Forward variant.
 *
 * A full, believable Revive app view — browser chrome, left nav, inbox
 * list, open thread with a real back-and-forth SMS conversation, an
 * AI-drafted reply awaiting approval, and a stat rail. Built entirely
 * in JSX + SVG + Tailwind — no screenshots, no images, nothing faked
 * with a bitmap. Every pixel is authored.
 *
 * Design tells that sell "this is real":
 *  - Tabular timestamps in a monospace font
 *  - Status pills with coloured dots, each status has a purpose
 *  - AI-draft pattern: dashed blue border + "Awaiting you" affordance
 *  - Live pulse on the "in-flight" thread
 *  - Typing caret in a composer input
 *  - Realistic names / numbers / ticket dates
 */
export function DashboardMock() {
  return (
    <div className={`${s.mockShell} w-full`}>
      <BrowserChrome />
      <div className="grid grid-cols-[56px_1fr] md:grid-cols-[64px_300px_1fr] min-h-[520px] md:min-h-[600px]">
        <SidebarNav />
        <div className="hidden md:flex flex-col border-r border-white/[0.07] bg-[#080D1C]">
          <ThreadList />
        </div>
        <ThreadView />
      </div>
    </div>
  );
}

/* ─── Browser chrome ──────────────────────────────────── */

function BrowserChrome() {
  return (
    <div className={`${s.chromeBar} h-10 px-3.5 flex items-center gap-3`}>
      <div className="flex items-center gap-1.5">
        <div className="w-[11px] h-[11px] rounded-full bg-[#FF5F57]" />
        <div className="w-[11px] h-[11px] rounded-full bg-[#FEBC2E]" />
        <div className="w-[11px] h-[11px] rounded-full bg-[#28C840]" />
      </div>
      <div className="flex-1 flex justify-center">
        <div
          className={`${s.mono} h-6 px-3 inline-flex items-center gap-1.5 rounded-md bg-[#0F1528] border border-white/[0.04] text-[11px] text-[var(--pf-ink-on-dark-muted)]`}
        >
          <Lock className="w-2.5 h-2.5 text-[var(--pf-green)]" />
          <span className="text-[var(--pf-ink-on-dark-subtle)]">app.revive.text</span>
          <span className="text-white/90">/inbox</span>
        </div>
      </div>
      <div
        className={`${s.mono} hidden md:flex items-center gap-1 text-[10px] text-[var(--pf-ink-on-dark-faint)] uppercase tracking-wider`}
      >
        <span className={s.pulseDot} />
        <span className="ml-1">Live</span>
      </div>
    </div>
  );
}

/* ─── Left sidebar ────────────────────────────────────── */

function SidebarNav() {
  const items = [
    { icon: Inbox, label: "Inbox", active: true, badge: 3 },
    { icon: Send, label: "Campaigns" },
    { icon: Users, label: "Contacts" },
    { icon: BarChart3, label: "Reports" },
    { icon: Settings, label: "Settings" },
  ];

  return (
    <aside className="bg-[#060A15] border-r border-white/[0.05] flex flex-col items-center py-4 gap-1">
      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--pf-accent)] to-[var(--pf-violet)] flex items-center justify-center shadow-lg shadow-[var(--pf-accent-glow)]">
        <span className="text-white font-bold text-sm">R</span>
      </div>
      <div className="h-px w-8 bg-white/[0.06] my-3" />
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.label}
            title={item.label}
            className={`relative w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
              item.active
                ? "bg-white/[0.08] text-white"
                : "text-white/50 hover:text-white hover:bg-white/[0.04]"
            }`}
          >
            <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
            {item.badge ? (
              <span
                className={`${s.mono} absolute top-1 right-1 h-4 min-w-4 px-1 rounded-full bg-[var(--pf-accent)] text-[10px] font-medium text-white flex items-center justify-center`}
              >
                {item.badge}
              </span>
            ) : null}
          </button>
        );
      })}
      <div className="flex-1" />
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#5b6275] to-[#2a334d] flex items-center justify-center text-white text-[11px] font-semibold ring-2 ring-[#0A0F1F]">
        RL
      </div>
    </aside>
  );
}

/* ─── Thread list (middle column) ─────────────────────── */

type ThreadStatus = "draft" | "await" | "replied" | "booked" | "sent";

type Thread = {
  name: string;
  initials: string;
  avatarFrom: string;
  avatarTo: string;
  preview: string;
  time: string;
  status: ThreadStatus;
  active?: boolean;
  unread?: boolean;
  live?: boolean;
};

const threads: Thread[] = [
  {
    name: "Maria Rodriguez",
    initials: "MR",
    avatarFrom: "#7B5CFF",
    avatarTo: "#4F8CFF",
    preview: "Thursday afternoon works. Can you come…",
    time: "9:21 AM",
    status: "draft",
    active: true,
    live: true,
  },
  {
    name: "Derrick Okafor",
    initials: "DO",
    avatarFrom: "#10B981",
    avatarTo: "#0891B2",
    preview: "Sounds good. Send me the quote when you…",
    time: "8:04 AM",
    status: "await",
    unread: true,
  },
  {
    name: "Annie Chen",
    initials: "AC",
    avatarFrom: "#F59E0B",
    avatarTo: "#F43F5E",
    preview: "Booked for next Tuesday at 10 — thank you!",
    time: "Yesterday",
    status: "booked",
  },
  {
    name: "Javier Morales",
    initials: "JM",
    avatarFrom: "#4F8CFF",
    avatarTo: "#2563EB",
    preview: "Yeah the AC's been cycling weird lately…",
    time: "Yesterday",
    status: "replied",
  },
  {
    name: "Beth O'Donnell",
    initials: "BO",
    avatarFrom: "#EC4899",
    avatarTo: "#7B5CFF",
    preview: "No thanks, all set. Appreciate you checking.",
    time: "Mon",
    status: "replied",
  },
  {
    name: "Ray Castellano",
    initials: "RC",
    avatarFrom: "#F43F5E",
    avatarTo: "#F59E0B",
    preview: "Hey Ray, it's Miguel at Ocean Plumbing…",
    time: "Mon",
    status: "sent",
  },
  {
    name: "Priya Shah",
    initials: "PS",
    avatarFrom: "#10B981",
    avatarTo: "#4F8CFF",
    preview: "Panel upgrade quote attached — let me know…",
    time: "Sun",
    status: "await",
  },
];

function ThreadList() {
  return (
    <>
      <div className="h-14 flex items-center px-4 border-b border-white/[0.06]">
        <h3 className="text-white text-[15px] font-semibold tracking-tight">Inbox</h3>
        <span className={`${s.mono} ml-2 text-[10px] text-[var(--pf-ink-on-dark-subtle)] uppercase tracking-wider`}>
          127
        </span>
        <div className="ml-auto flex items-center gap-1">
          <button className="w-7 h-7 rounded-md hover:bg-white/[0.06] text-white/60 flex items-center justify-center">
            <Search className="w-3.5 h-3.5" />
          </button>
          <button className="w-7 h-7 rounded-md hover:bg-white/[0.06] text-white/60 flex items-center justify-center">
            <Filter className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex gap-1.5 px-3 py-2.5 border-b border-white/[0.05]">
        <FilterPill active>All · 127</FilterPill>
        <FilterPill accent>Pending · 3</FilterPill>
        <FilterPill>Replied · 34</FilterPill>
      </div>

      {/* Thread items */}
      <div className="flex-1 overflow-hidden">
        {threads.map((t, i) => (
          <ThreadRow key={i} thread={t} />
        ))}
      </div>
    </>
  );
}

function FilterPill({
  children,
  active,
  accent,
}: {
  children: React.ReactNode;
  active?: boolean;
  accent?: boolean;
}) {
  const base = "inline-flex items-center h-6 px-2.5 rounded-full text-[11px] font-medium transition-colors";
  if (accent) {
    return (
      <span
        className={`${base} bg-[var(--pf-accent-soft)] text-[var(--pf-accent)] ring-1 ring-inset ring-[var(--pf-accent-soft)]`}
      >
        {children}
      </span>
    );
  }
  if (active) {
    return <span className={`${base} bg-white/[0.08] text-white`}>{children}</span>;
  }
  return (
    <span className={`${base} text-[var(--pf-ink-on-dark-muted)] hover:bg-white/[0.04]`}>
      {children}
    </span>
  );
}

function ThreadRow({ thread }: { thread: Thread }) {
  const t = thread;
  return (
    <button
      className={`w-full text-left px-3 py-3 border-l-2 transition-colors ${
        t.active
          ? "bg-white/[0.04] border-[var(--pf-accent)]"
          : "border-transparent hover:bg-white/[0.025]"
      }`}
    >
      <div className="flex items-start gap-3">
        <Avatar initials={t.initials} from={t.avatarFrom} to={t.avatarTo} live={t.live} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`text-[13px] font-medium truncate ${
                t.unread ? "text-white" : "text-white/85"
              }`}
            >
              {t.name}
            </span>
            <span
              className={`${s.mono} ${s.tabular} ml-auto text-[10px] text-[var(--pf-ink-on-dark-subtle)] shrink-0`}
            >
              {t.time}
            </span>
          </div>
          <p
            className={`mt-0.5 text-[12px] leading-snug truncate ${
              t.unread ? "text-white/75" : "text-[var(--pf-ink-on-dark-muted)]"
            }`}
          >
            {t.preview}
          </p>
          <div className="mt-1.5 flex items-center gap-2">
            <ThreadStatusPill status={t.status} />
          </div>
        </div>
      </div>
    </button>
  );
}

function Avatar({
  initials,
  from,
  to,
  live,
  size = 32,
}: {
  initials: string;
  from: string;
  to: string;
  live?: boolean;
  size?: number;
}) {
  return (
    <div className="relative shrink-0">
      <div
        className="rounded-full flex items-center justify-center text-white font-semibold"
        style={{
          width: size,
          height: size,
          fontSize: size * 0.36,
          background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
        }}
      >
        {initials}
      </div>
      {live ? (
        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[var(--pf-green)] ring-2 ring-[#080D1C]" />
      ) : null}
    </div>
  );
}

function ThreadStatusPill({ status }: { status: ThreadStatus }) {
  const map: Record<
    ThreadStatus,
    { label: string; color: string; bg: string; ring: string }
  > = {
    draft: {
      label: "AI drafted · you",
      color: "text-[var(--pf-accent)]",
      bg: "bg-[var(--pf-accent-soft)]",
      ring: "ring-[var(--pf-accent-soft)]",
    },
    await: {
      label: "Awaiting you",
      color: "text-[var(--pf-amber)]",
      bg: "bg-[var(--pf-amber-soft)]",
      ring: "ring-[var(--pf-amber-soft)]",
    },
    replied: {
      label: "Replied",
      color: "text-white/70",
      bg: "bg-white/[0.06]",
      ring: "ring-white/[0.06]",
    },
    sent: {
      label: "Sent",
      color: "text-white/50",
      bg: "bg-white/[0.04]",
      ring: "ring-white/[0.04]",
    },
    booked: {
      label: "Booked",
      color: "text-[var(--pf-green)]",
      bg: "bg-[var(--pf-green-soft)]",
      ring: "ring-[var(--pf-green-soft)]",
    },
  };
  const st = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1 h-5 px-1.5 rounded-md text-[10px] font-medium ring-1 ring-inset ${st.color} ${st.bg} ${st.ring}`}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: "currentColor" }}
      />
      {st.label}
    </span>
  );
}

/* ─── Thread view (right column) ──────────────────────── */

function ThreadView() {
  return (
    <section className="flex flex-col bg-[#0A0F1F] relative overflow-hidden">
      {/* Thread header */}
      <div className="h-14 flex items-center px-4 md:px-5 gap-3 border-b border-white/[0.06]">
        <Avatar initials="MR" from="#7B5CFF" to="#4F8CFF" size={36} />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-white text-[14px] font-semibold tracking-tight">
              Maria Rodriguez
            </span>
            <span
              className={`${s.mono} text-[10px] text-[var(--pf-ink-on-dark-subtle)] uppercase tracking-wider hidden md:inline`}
            >
              +1 (718) 555-0142
            </span>
          </div>
          <div
            className={`${s.mono} text-[10px] text-[var(--pf-ink-on-dark-subtle)] uppercase tracking-wider`}
          >
            <span className="inline-flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-white/30" />
              Last served · Water heater · Mar 2021
              <span className="hidden md:inline"> · Ticket #4421</span>
            </span>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden md:inline-flex items-center gap-1.5 h-6 px-2.5 rounded-md text-[11px] font-medium text-[var(--pf-green)] bg-[var(--pf-green-soft)] ring-1 ring-inset ring-[var(--pf-green-soft)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--pf-green)]" />
            Ready to book
          </span>
          <button className="w-7 h-7 rounded-md hover:bg-white/[0.06] text-white/60 flex items-center justify-center">
            <Phone className="w-3.5 h-3.5" />
          </button>
          <button className="w-7 h-7 rounded-md hover:bg-white/[0.06] text-white/60 flex items-center justify-center">
            <MoreHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Conversation */}
      <div className="flex-1 px-4 md:px-6 py-5 md:py-6 space-y-4 overflow-hidden">
        <DaySeparator label="Tuesday · April 14" />

        <Message side="out" time="2:14 PM" sender="Ocean Plumbing">
          Hey Maria, it&apos;s Miguel at Ocean Plumbing. We swapped out your water
          heater back in March &apos;21 — figured I&apos;d check in. How&apos;s it holding up?
          No pressure, just like to keep tabs on our customers.
        </Message>

        <Message side="in" time="4:02 PM">
          Oh wow, hi Miguel! Yeah it&apos;s still going strong. Honestly haven&apos;t
          thought about it in years 😅
        </Message>

        <Message side="out" time="4:07 PM" sender="Ocean Plumbing">
          Good sign. At 4 years in, tanks are usually fine but worth a 5-min
          flush to keep it happy. Want me to swing by this week? I&apos;m in the
          neighborhood Thursday.
        </Message>

        <DaySeparator label="Today" />

        <Message side="in" time="9:21 AM" delivered>
          Actually yes please. Thursday afternoon works. Can you come around 3?
        </Message>

        {/* AI draft */}
        <AiDraft />

        {/* Composer — inert but styled */}
        <div className="pt-3">
          <div className="flex items-center gap-2 h-11 rounded-xl bg-[#11172A] border border-white/[0.06] px-3">
            <Paperclip className="w-4 h-4 text-white/40" />
            <div className={`flex-1 text-[13px] text-white/40 ${s.mono}`}>
              <span>Reply as Miguel</span>
              <span className={s.textCaret} />
            </div>
            <span className={`${s.mono} text-[10px] text-white/30 hidden md:inline`}>
              Auto-saved
            </span>
            <button className="h-7 px-2.5 rounded-md bg-white/[0.06] hover:bg-white/[0.1] text-white/60 inline-flex items-center gap-1 text-[11px] font-medium">
              <Sparkles className="w-3 h-3" />
              AI
            </button>
          </div>
        </div>
      </div>

      {/* Right rail — status card, floating on larger screens */}
      <div className="hidden lg:flex absolute top-[72px] right-5 w-[186px] flex-col gap-3">
        <MetricCard label="Pending approval" value="3" change="+1 today" accent />
        <MetricCard label="Reply rate" value="34%" change="↑ from Suparev benchmark" />
        <MetricCard label="Ready to book" value="7" change="$23.4k recovered" good />
        <MetricCard label="This month" value="$41k" change="from 41 customers" />
      </div>
    </section>
  );
}

function DaySeparator({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 py-1">
      <div className="h-px flex-1 bg-white/[0.06]" />
      <span
        className={`${s.mono} text-[10px] text-[var(--pf-ink-on-dark-subtle)] uppercase tracking-wider`}
      >
        {label}
      </span>
      <div className="h-px flex-1 bg-white/[0.06]" />
    </div>
  );
}

function Message({
  side,
  time,
  sender,
  delivered,
  children,
}: {
  side: "in" | "out";
  time: string;
  sender?: string;
  delivered?: boolean;
  children: React.ReactNode;
}) {
  const isOut = side === "out";
  return (
    <div className={`flex ${isOut ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[80%] ${isOut ? "items-end" : "items-start"} flex flex-col`}>
        <div
          className={`${isOut ? s.bubbleOut : s.bubbleIn} rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed`}
        >
          {children}
        </div>
        <div
          className={`${s.mono} ${s.tabular} mt-1 text-[10px] text-[var(--pf-ink-on-dark-subtle)] flex items-center gap-1.5 ${
            isOut ? "flex-row-reverse" : ""
          }`}
        >
          <span>{time}</span>
          {sender ? <span className="opacity-60">· {sender}</span> : null}
          {delivered ? (
            <CheckCheck className="w-3 h-3 text-[var(--pf-accent)]" />
          ) : null}
        </div>
      </div>
    </div>
  );
}

function AiDraft() {
  return (
    <div className="flex justify-end">
      <div className="max-w-[82%] w-full md:w-auto">
        <div className="flex items-center gap-1.5 mb-1.5 justify-end">
          <Sparkles className="w-3 h-3 text-[var(--pf-accent)]" />
          <span
            className={`${s.mono} text-[10px] text-[var(--pf-accent)] uppercase tracking-wider font-medium`}
          >
            AI drafted · awaiting your approval
          </span>
        </div>
        <div className={`${s.bubbleDraft} rounded-2xl px-4 py-3 text-[13px] leading-relaxed text-white/90`}>
          Thursday 3pm works. I&apos;ll bring a new T&amp;P valve just in case — no
          charge if we don&apos;t need it. I&apos;ll text you when I&apos;m 10 min out.
          <br />– Miguel
        </div>
        <div className="mt-2.5 flex items-center gap-2 justify-end">
          <button className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md bg-[var(--pf-accent)] hover:bg-[var(--pf-accent-hover)] text-white text-[11px] font-medium shadow-[0_1px_0_0_rgba(255,255,255,0.25)_inset]">
            <Check className="w-3 h-3" strokeWidth={3} />
            Approve &amp; send
          </button>
          <button className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md border border-white/[0.1] text-white/70 text-[11px] hover:bg-white/[0.04]">
            <Edit3 className="w-3 h-3" />
            Edit
          </button>
          <button className="inline-flex items-center gap-1 h-7 px-2 rounded-md text-white/50 text-[11px] hover:bg-white/[0.04] hover:text-white/80">
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  change,
  accent,
  good,
}: {
  label: string;
  value: string;
  change?: string;
  accent?: boolean;
  good?: boolean;
}) {
  return (
    <div className="rounded-xl bg-[#0D1323]/80 backdrop-blur border border-white/[0.06] px-3 py-2.5">
      <div
        className={`${s.mono} text-[9px] uppercase tracking-[0.12em] ${
          accent ? "text-[var(--pf-accent)]" : "text-[var(--pf-ink-on-dark-subtle)]"
        }`}
      >
        {label}
      </div>
      <div className={`${s.tabular} mt-1 text-white text-xl font-semibold`}>{value}</div>
      {change ? (
        <div
          className={`${s.mono} text-[10px] mt-0.5 ${
            good
              ? "text-[var(--pf-green)]"
              : accent
                ? "text-[var(--pf-accent)]/70"
                : "text-[var(--pf-ink-on-dark-subtle)]"
          }`}
        >
          {change}
        </div>
      ) : null}
    </div>
  );
}

/* ─── Annotation overlay — placed around the mock ─────── */

export function AnnotationOverlay() {
  // Kept as its own export so Hero can position it independently. Uses
  // absolute positioning and an SVG layer for the dashed guide lines.
  return (
    <>
      {/* Top-left: AI draft callout */}
      <div
        className={`${s.annotation} hidden xl:flex absolute -left-8 top-[42%] w-[220px] flex-col items-end`}
      >
        <div className="flex items-center gap-2 text-right">
          <div>
            <div className="uppercase tracking-wider text-[10px] text-[var(--pf-accent)] font-medium">
              01 · AI-drafted reply
            </div>
            <p className="mt-1 text-[12px] text-[var(--pf-ink-muted)] leading-snug">
              Every reply written, staged for your one-tap approval. You can auto-approve after the first 20.
            </p>
          </div>
          <span className={s.annotationDot} />
        </div>
      </div>

      {/* Top-right: status callout */}
      <div
        className={`${s.annotation} hidden xl:flex absolute -right-6 top-[10%] w-[200px] flex-col items-start`}
      >
        <div className="flex items-center gap-2">
          <span className={s.annotationDot} />
          <div>
            <div className="uppercase tracking-wider text-[10px] text-[var(--pf-accent)] font-medium">
              02 · Thread status
            </div>
            <p className="mt-1 text-[12px] text-[var(--pf-ink-muted)] leading-snug">
              AI tags each thread in real time — &ldquo;ready to book&rdquo; is your cue to reach in.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom-left: history callout */}
      <div
        className={`${s.annotation} hidden xl:flex absolute -left-10 bottom-[14%] w-[220px] flex-col items-end`}
      >
        <div className="flex items-center gap-2 text-right">
          <div>
            <div className="uppercase tracking-wider text-[10px] text-[var(--pf-accent)] font-medium">
              03 · Customer history
            </div>
            <p className="mt-1 text-[12px] text-[var(--pf-ink-muted)] leading-snug">
              Every message is grounded in the actual job we did, the date, the ticket number.
            </p>
          </div>
          <span className={s.annotationDot} />
        </div>
      </div>

      {/* Bottom-right: metrics callout */}
      <div
        className={`${s.annotation} hidden xl:flex absolute -right-10 bottom-[28%] w-[210px] flex-col items-start`}
      >
        <div className="flex items-center gap-2">
          <span className={s.annotationDot} />
          <div>
            <div className="uppercase tracking-wider text-[10px] text-[var(--pf-accent)] font-medium">
              04 · Live metrics
            </div>
            <p className="mt-1 text-[12px] text-[var(--pf-ink-muted)] leading-snug">
              Pending, replied, ready — so you always know what&apos;s in the pipe.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

/* ─── A compact peek variant for mobile / final CTA ───── */

export function DashboardPeek() {
  return (
    <div className={`${s.mockShell} w-full max-w-[420px]`}>
      <BrowserChrome />
      <div className="p-4 bg-[#0A0F1F] space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3 h-3 text-[var(--pf-accent)]" />
          <span
            className={`${s.mono} text-[10px] text-[var(--pf-accent)] uppercase tracking-wider font-medium`}
          >
            AI drafted · awaiting you
          </span>
          <ChevronRight className="w-3 h-3 text-white/30 ml-auto" />
        </div>
        <div className={`${s.bubbleDraft} rounded-xl px-3 py-2.5 text-[12px] leading-relaxed text-white/90`}>
          Thursday 3pm works. I&apos;ll bring a new T&amp;P valve just in case — no
          charge if we don&apos;t need it.
        </div>
        <div className="flex gap-2">
          <button className="flex-1 h-8 rounded-md bg-[var(--pf-accent)] text-white text-[11px] font-medium inline-flex items-center justify-center gap-1">
            <Check className="w-3 h-3" strokeWidth={3} /> Approve &amp; send
          </button>
          <button className="h-8 px-3 rounded-md border border-white/[0.1] text-white/70 text-[11px]">
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}
