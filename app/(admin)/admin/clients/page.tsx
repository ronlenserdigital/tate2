import { db } from "@/lib/db";
import { formatCurrency } from "@/lib/utils";
import { PageHeader, Stat, Card, Chip, EmptyState } from "@/components/ui";

export const revalidate = 0;

export default async function AdminClientsPage() {
  const accounts = await db.account.findMany({
    where: { role: "CLIENT" },
    include: {
      business: {
        include: {
          campaigns: {
            include: { _count: { select: { contacts: true } } },
          },
          _count: { select: { contacts: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const activeCount = accounts.filter(
    (a) => a.subscriptionStatus === "ACTIVE" || a.subscriptionStatus === "SETUP_PAID"
  ).length;
  const mrr = activeCount * 247;

  return (
    <div>
      <PageHeader
        title="All clients"
        description="Admin view. Every Revive account and its state at a glance."
      />

      <div className="grid grid-cols-3 gap-4 mb-8">
        <Stat label="Total clients" value={accounts.length} />
        <Stat label="Active" value={activeCount} />
        <Stat label="Est. MRR" value={formatCurrency(mrr)} tone="brand" />
      </div>

      {accounts.length === 0 ? (
        <EmptyState
          title="No clients yet"
          description="Once someone signs up, you&rsquo;ll see them here."
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[11px] font-semibold text-subtle uppercase tracking-wider bg-sunken border-b border-app">
                  <Th>Client</Th>
                  <Th>Business</Th>
                  <Th>Status</Th>
                  <Th className="text-right">Contacts</Th>
                  <Th className="text-right">Campaigns</Th>
                  <Th className="text-right">Sent</Th>
                  <Th className="text-right">Warm</Th>
                  <Th>Joined</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {accounts.map((a) => {
                  const isActive =
                    a.subscriptionStatus === "ACTIVE" ||
                    a.subscriptionStatus === "SETUP_PAID";
                  const isCanceled = a.subscriptionStatus === "CANCELED";
                  const warmLeads =
                    a.business?.campaigns.reduce((sum, c) => sum + c.warmLeads, 0) ?? 0;
                  const totalSent =
                    a.business?.campaigns.reduce((sum, c) => sum + c.sentCount, 0) ?? 0;

                  return (
                    <tr key={a.id} className="hover:bg-sunken transition-colors">
                      <Td>
                        <div className="text-ink font-medium">{a.email}</div>
                      </Td>
                      <Td>
                        {a.business ? (
                          <div>
                            <div className="text-ink">{a.business.name}</div>
                            <div className="text-xs text-subtle mt-0.5">
                              {a.business.ownerName}
                            </div>
                          </div>
                        ) : (
                          <span className="text-faint text-xs">Not set up</span>
                        )}
                      </Td>
                      <Td>
                        <Chip
                          tone={isActive ? "brand" : isCanceled ? "danger" : "neutral"}
                        >
                          {isActive
                            ? "Active"
                            : isCanceled
                            ? "Canceled"
                            : a.subscriptionStatus.toLowerCase().replace("_", " ")}
                        </Chip>
                      </Td>
                      <Td className="text-right tnum text-muted">
                        {a.business?._count.contacts ?? 0}
                      </Td>
                      <Td className="text-right tnum text-muted">
                        {a.business?.campaigns.length ?? 0}
                      </Td>
                      <Td className="text-right tnum text-muted">{totalSent}</Td>
                      <Td className="text-right">
                        {warmLeads > 0 ? (
                          <span className="text-warm font-semibold tnum">{warmLeads}</span>
                        ) : (
                          <span className="text-faint">—</span>
                        )}
                      </Td>
                      <Td className="text-xs text-subtle tnum">
                        {new Date(a.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "2-digit",
                        })}
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

function Th({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <th className={`px-5 py-3 text-left font-semibold ${className}`}>{children}</th>;
}

function Td({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <td className={`px-5 py-3.5 align-top ${className}`}>{children}</td>;
}
