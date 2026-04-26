import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { formatPhone, timeAgo } from "@/lib/utils";
import { Inbox as InboxIcon, Clock } from "lucide-react";
import { PageHeader, EmptyState, Chip, SectionTitle } from "@/components/ui";

export const revalidate = 0;

export default async function InboxPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const account = await db.account.findUnique({
    where: { clerkUserId: userId },
    include: { business: true },
  });

  if (!account?.business) {
    return (
      <div>
        <PageHeader title="Inbox" description="Replies from your campaigns will appear here." />
        <EmptyState
          title="Set up your business first"
          description="Once you've added your profile and sent a campaign, replies land here automatically."
        />
      </div>
    );
  }

  const conversations = await db.conversation.findMany({
    where: { contact: { businessId: account.business.id } },
    include: {
      contact: {
        select: { name: true, phone: true, serviceType: true },
      },
    },
    orderBy: [{ isWarmLead: "desc" }, { lastActivity: "desc" }],
  });

  const warmLeads = conversations.filter((c) => c.isWarmLead);
  const regular = conversations.filter((c) => !c.isWarmLead);

  return (
    <div>
      <PageHeader
        title="Inbox"
        description={
          conversations.length === 0
            ? "Replies from your campaigns will appear here in real time."
            : `${conversations.length} reply thread${conversations.length === 1 ? "" : "s"}${
                warmLeads.length ? ` · ${warmLeads.length} warm` : ""
              }`
        }
      />

      {conversations.length === 0 ? (
        <EmptyState
          icon={<InboxIcon className="h-7 w-7" />}
          title="No replies yet"
          description="Once someone replies to one of your messages, you'll see the full thread here. Warm leads — people ready to book — are pulled to the top."
        />
      ) : (
        <div className="space-y-10">
          {warmLeads.length > 0 && (
            <section>
              <SectionTitle>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--warm)]" />
                  Warm leads — ready to book
                </span>
              </SectionTitle>
              <div className="space-y-3">
                {warmLeads.map((conv) => (
                  <ConvCard
                    key={conv.id}
                    conv={conv}
                    calendlyUrl={account.business!.calendlyUrl}
                    warm
                  />
                ))}
              </div>
            </section>
          )}

          {regular.length > 0 && (
            <section>
              {warmLeads.length > 0 && <SectionTitle>All other replies</SectionTitle>}
              <div className="space-y-3">
                {regular.map((conv) => (
                  <ConvCard
                    key={conv.id}
                    conv={conv}
                    calendlyUrl={account.business!.calendlyUrl}
                    warm={false}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

function ConvCard({
  conv,
  calendlyUrl,
  warm,
}: {
  conv: {
    id: string;
    contact: { name: string; phone: string; serviceType: string | null };
    messagesJson: unknown;
    isWarmLead: boolean;
    lastActivity: Date;
  };
  calendlyUrl: string;
  warm: boolean;
}) {
  const messages =
    (conv.messagesJson as Array<{ role: string; content: string }>) || [];

  return (
    <div
      className={`card overflow-hidden ${
        warm
          ? "border-[color-mix(in_oklch,var(--warm)_25%,var(--border))]"
          : ""
      }`}
    >
      <div
        className={`px-5 py-3 flex items-center justify-between border-b border-app ${
          warm ? "bg-[var(--warm-soft)]" : "bg-sunken"
        }`}
      >
        <div className="flex items-center gap-3">
          {warm && <Chip tone="warm">Warm</Chip>}
          <span className="font-semibold text-ink text-sm">
            {conv.contact.name || "Unknown"}
          </span>
          <span className="text-xs font-mono text-subtle">
            {formatPhone(conv.contact.phone)}
          </span>
          {conv.contact.serviceType && (
            <span className="text-xs text-subtle">· {conv.contact.serviceType}</span>
          )}
        </div>
        <div className="flex items-center gap-1 text-xs text-subtle">
          <Clock className="h-3 w-3" />
          {timeAgo(conv.lastActivity)}
        </div>
      </div>

      <div className="px-5 py-4 space-y-2.5 max-h-64 overflow-y-auto">
        {messages.slice(-8).map((m, i) => (
          <div
            key={i}
            className={`flex ${m.role === "assistant" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] text-[0.9375rem] px-3.5 py-2.5 rounded-2xl leading-relaxed ${
                m.role === "assistant"
                  ? "bg-[var(--brand)] text-white rounded-br-sm"
                  : "bg-sunken text-ink rounded-bl-sm border border-app"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
      </div>

      {warm && calendlyUrl && (
        <div className="px-5 py-3 border-t border-app bg-[var(--warm-soft)]/50 flex items-center justify-between gap-4">
          <p className="text-xs text-warm">Booking link shared automatically</p>
          <a
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-warm underline underline-offset-2 truncate max-w-[50%]"
          >
            {calendlyUrl.replace(/^https?:\/\//, "")}
          </a>
        </div>
      )}
    </div>
  );
}
