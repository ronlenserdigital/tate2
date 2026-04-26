import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { Sidebar } from "@/components/Sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const account = await db.account.findUnique({
    where: { clerkUserId: userId },
    include: { business: true },
  });
  if (!account || account.role !== "ADMIN") redirect("/dashboard");

  return (
    <div className="flex min-h-screen bg-app">
      <Sidebar
        businessName={account.business?.name ?? "Admin"}
        isAdmin
      />
      <main className="flex-1 ml-60 min-h-screen">
        <div className="px-8 py-10 max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
