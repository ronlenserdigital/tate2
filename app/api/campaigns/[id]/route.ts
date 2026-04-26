import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const account = await db.account.findUnique({
    where: { clerkUserId: userId },
    include: { business: true },
  });

  if (!account?.business) return NextResponse.json({ campaign: null });

  const campaign = await db.campaign.findFirst({
    where: { id: params.id, businessId: account.business.id },
    include: {
      contacts: {
        include: {
          contact: {
            select: { id: true, name: true, phone: true, serviceType: true, segment: true },
          },
        },
        orderBy: { contact: { priorityScore: "desc" } },
      },
    },
  });

  return NextResponse.json({ campaign });
}
