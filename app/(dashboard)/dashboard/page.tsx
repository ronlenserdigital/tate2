import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { formatCurrency } from "@/lib/utils";
import { ArrowRight, Send } from "lucide-react";
import {
  PageHeader,
  Stat,
  EmptyState,
  Chip,
  LinkButton,
  SectionTitle,
} from "@/components/ui";

async function getStats(clerkUserId: string) {
  const account = await db.account.findUnique({
    where: { clerkUserId },
    include: {
      business: {
        include: {
          campaigns: {
            include: { contacts: true },
            orderBy: { createdAt: "desc" },
            take: 5,
          },
          contacts: true,
        },
      },
    },
  });

  if (!account?.business) return null;

  const biz = account.business;
  const allCampaignContacts = biz.campaigns.flatMap((c) => c.contacts);
  const sent = allCampaignContacts.filter((cc) => cc.status === "SENT").length;
  const replied = await db.conversation.count({
    where: { contact: { businessId: biz.id } },
  });
  const warm = await db.conversation.count({
    where: { contact: { businessId: biz.id }, isWarmLead: true },
  });
  const totalContacts = biz.contacts.length;

  return {
    business: biz,
    stats: { sent, replied, warm, totalContacts },
    recentCampaigns: biz.campaigns,
  };
}

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const data = await getStats(userId);

  if (!data) {
    return (
      <div>
        <PageHeader
          eyebrow="00 / Get started"
          title="Welcome to Revive"
          description="Three steps and your first batch of old customers will be on their way back."
        />

        <ol className="hairline-top">
          <OnboardStep
            step={1}
            title="Set up your business profile"
            body="Tell us your business name, tone of voice, and a few examples of how you talk. We use this to write messages that sound like you — not like a marketing agency."
            action={
              <LinkButton href="/settings" size="sm">
                Set up profile <ArrowRight className="h-4 w-4" />
              </LinkButton>
            }
            active
          />
          <OnboardStep
            step={2}
            title="Upload your customer list"
            body="CSV or Excel with phone numbers. We'll clean it, dedupe it, and segment by recency and spend automatically."
          />
          <OnboardStep
            step={3}
            title="Launch your first campaign"
            body="You'll see every message before it sends. Approve the batch, then replies start landing in your inbox within minutes."
          />
        </ol>
      </div>
    );
  }

  const { business, stats, recentCampaigns } = data;
  const replyRate = stats.sent > 0 ? Math.round((stats.replied / stats.sent) * 100) : 0;
  const estRevenue = stats.warm * 800;

  return (
    <div>
      <PageHeader
        eyebrow="01 / Overview"
        title={business.name}
        description="A shop slip for your reactivation work this period."
        action={
          <LinkButton href="/campaign" size="md">
            <Send className="h-4 w-4" /> New campaign
          </LinkButton>
        }
      />

      {stats.warm > 0 && <RevenueReceipt warm={stats.warm} estRevenue={estRevenue} />}

      <div className="stat-row grid grid-cols-2 lg:grid-cols-4 mb-12">
        <Stat label="Contacts" value={stats.totalContacts.toLocaleString()} />
        <Stat label="Messages sent" value={stats.sent.toLocaleString()} />
        <Stat
          label="Reply rate"
          value={`${replyRate}%`}
          sub={`${stats.replied.toLocaleString()} replies`}
          tone={replyRate >= 5 ? "brand" : "neutral"}
        />
        <Stat
          label="Warm leads"
          value={stats.warm.toLocaleString()}
          sub="ready to book"
          tone="warm"
        />
      </div>

      <SectionTitle
        action={
          <Link
            href="/campaign"
            className="label-mono text-subtle hover:text-ink transition-colors"
          >
            View all →
          </Link>
        }
      >
        02 / Recent campaigns
      </SectionTitle>

      {recentCampaigns.length === 0 ? (
        <EmptyState
          code="E_001 / No campaigns"
          title="No campaigns yet"
          description="Upload your customer list, then create your first campaign."
          action={<LinkButton href="/contacts">Upload contacts</LinkButton>}
        />
      ) : (
        <div className="hairline-top">
          {recentCampaigns.map((c) => {
            const sent = c.contacts.filter((cc) => cc.status === "SENT").length;
            const date = new Date(c.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            });
            return (
              <Link
                key={c.id}
                href={`/campaign/${c.id}`}
                className="group flex items-center justify-between gap-6 px-2 py-4 hairline-bottom hover:bg-[color-mix(in_oklch,var(--paper)_60%,transparent)] transition-colors"
              >
                <div className="flex items-center gap-6 min-w-0">
                  <div className="w-12 label-mono text-faint shrink-0">{date}</div>
                  <div className="min-w-0">
                    <div className="text-[0.9375rem] font-medium text-ink truncate">
                      Campaign · {c.contacts.length.toLocaleString()} contacts
                    </div>
                    <div className="label-mono text-subtle mt-1.5">
                      {sent.toLocaleString()} sent
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <StatusChip status={c.status} />
                  <ArrowRight className="h-4 w-4 text-faint group-hover:text-ink group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function RevenueReceipt({
  warm,
  estRevenue,
}: {
  warm: number;
  estRevenue: number;
}) {
  return (
    <div className="relative mb-10">
      <div className="receipt-edge-top" />
      <div className="receipt px-8 py-7">
        <div className="flex items-start justify-between gap-8 flex-wrap">
          <div className="flex-1 min-w-[260px]">
            <div className="flex items-baseline gap-3 mb-4">
              <span className="label-mono text-[var(--warm-ink)]">
                Warm leads / est. revenue recovered
              </span>
              <span className="h-px flex-1 bg-[var(--rule-faint)] min-w-[40px]" aria-hidden />
              <span className="label-mono text-faint">Period · current</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-[3.25rem] font-semibold tnum tracking-[-0.035em] text-ink leading-[0.95]">
                {formatCurrency(estRevenue)}
              </span>
              <span className="label-mono text-faint">USD</span>
            </div>
            <p className="mt-4 text-[0.8125rem] text-muted max-w-lg leading-relaxed">
              <span className="tnum font-medium text-ink">{warm}</span> warm lead
              {warm === 1 ? "" : "s"} ready to book.
              Estimate assumes{" "}
              <span className="tnum font-medium text-ink">$800</span> average job
              value<sup className="fn">1</sup>.
            </p>
          </div>
          <div className="flex flex-col items-end gap-3 pt-1">
            <LinkButton href="/inbox" variant="secondary" size="sm">
              See warm leads <ArrowRight className="h-4 w-4" />
            </LinkButton>
            <span className="label-mono text-faint">Inbox · action required</span>
          </div>
        </div>
      </div>
      <div className="receipt-edge-bottom" />
    </div>
  );
}

function OnboardStep({
  step,
  title,
  body,
  action,
  active,
}: {
  step: number;
  title: string;
  body: string;
  action?: React.ReactNode;
  active?: boolean;
}) {
  return (
    <li className="flex gap-8 items-start py-7 hairline-bottom">
      <div className="flex flex-col items-start gap-2 w-20 shrink-0">
        <span className="label-mono text-faint">Step</span>
        <span
          className={`text-[2rem] font-semibold tnum leading-none tracking-[-0.02em] ${
            active ? "text-[var(--brand)]" : "text-faint"
          }`}
        >
          {step.toString().padStart(2, "0")}
        </span>
      </div>
      <div className="flex-1 min-w-0 space-y-2">
        <div
          className={`text-[1rem] font-semibold ${active ? "text-ink" : "text-subtle"}`}
        >
          {title}
        </div>
        <p className="text-sm text-muted leading-relaxed max-w-xl">{body}</p>
        {action && <div className="pt-3">{action}</div>}
      </div>
      <div className="hidden md:block w-24 shrink-0 text-right">
        {active ? (
          <span className="label-mono text-[var(--brand)]">Next</span>
        ) : (
          <span className="label-mono text-faint">Pending</span>
        )}
      </div>
    </li>
  );
}

function StatusChip({ status }: { status: string }) {
  const tone =
    status === "COMPLETE" ? "brand" :
    status === "SENDING" ? "brand" :
    status === "READY" ? "warm" :
    "neutral";
  const label =
    status === "COMPLETE" ? "Complete" :
    status === "SENDING" ? "Sending" :
    status === "READY" ? "Ready to send" :
    status === "DRAFT" ? "Draft" :
    status.toLowerCase();
  return <Chip tone={tone as "brand" | "warm" | "neutral"}>{label}</Chip>;
}
