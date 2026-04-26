import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string; ccId: string } }
) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { messageBody } = await req.json();
  if (!messageBody || typeof messageBody !== "string") {
    return NextResponse.json({ error: "Invalid message" }, { status: 400 });
  }

  const account = await db.account.findUnique({
    where: { clerkUserId: userId },
    include: { business: true },
  });

  if (!account?.business) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // Verify ownership
  const cc = await db.campaignContact.findFirst({
    where: {
      id: params.ccId,
      campaign: { id: params.id, businessId: account.business.id },
      status: "PENDING",
    },
  });

  if (!cc) return NextResponse.json({ error: "Not found or already sent" }, { status: 404 });

  await db.campaignContact.update({
    where: { id: params.ccId },
    data: { messageBody: messageBody.trim().slice(0, 1600) },
  });

  return NextResponse.json({ ok: true });
}
