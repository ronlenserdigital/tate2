import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const account = await db.account.findUnique({
    where: { clerkUserId: userId },
    include: { business: true },
  });

  if (!account?.business) return NextResponse.json({ contacts: [] });

  const contacts = await db.contact.findMany({
    where: { businessId: account.business.id },
    orderBy: [{ isDormant: "desc" }, { priorityScore: "desc" }, { name: "asc" }],
  });

  return NextResponse.json({ contacts });
}
