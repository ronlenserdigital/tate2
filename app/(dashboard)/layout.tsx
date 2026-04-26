import { redirect } from "next/navigation";
import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { Sidebar } from "@/components/Sidebar";
import { DashboardGates } from "@/components/DashboardGates";

async function getOrCreateAccount(clerkUserId: string, email: string) {
  const adminIds = (process.env.ADMIN_USER_IDS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const role = adminIds.includes(clerkUserId) ? "ADMIN" : "CLIENT";

  return db.account.upsert({
    where: { clerkUserId },
    create: { clerkUserId, email, role: role as "ADMIN" | "CLIENT" },
    update: { email },
    include: { business: true },
  });
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const user = await currentUser();
  const email = user?.emailAddresses[0]?.emailAddress ?? "";
  const account = await getOrCreateAccount(userId, email);

  const hasOnboarding = !account.business;

  let warmLeadCount = 0;
  if (account.business) {
    warmLeadCount = await db.conversation.count({
      where: { contact: { businessId: account.business.id }, isWarmLead: true },
    });
  }

  return (
    <div className="flex min-h-screen bg-app">
      <Sidebar
        businessName={account.business?.name ?? null}
        isAdmin={account.role === "ADMIN"}
        warmLeadCount={warmLeadCount}
      />
      <main className="flex-1 ml-60 min-h-screen">
        <DashboardGates
          role={account.role}
          subscriptionStatus={account.subscriptionStatus}
          hasOnboarding={hasOnboarding}
        >
          {children}
        </DashboardGates>
      </main>
    </div>
  );
}
