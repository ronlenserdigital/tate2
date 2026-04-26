import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sendSms } from "@/lib/twilio";

export const maxDuration = 300;

export async function POST(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const account = await db.account.findUnique({
    where: { clerkUserId: userId },
    include: { business: true },
  });

  if (!account?.business) {
    return NextResponse.json({ error: "No business profile" }, { status: 400 });
  }

  const biz = account.business;
  if (!biz.twilioFromNumber) {
    return NextResponse.json({ error: "Twilio number not configured" }, { status: 400 });
  }

  const campaign = await db.campaign.findFirst({
    where: { id: params.id, businessId: biz.id, status: "READY" },
  });

  if (!campaign) {
    return NextResponse.json({ error: "Campaign not found or not in READY state" }, { status: 404 });
  }

  await db.campaign.update({ where: { id: campaign.id }, data: { status: "SENDING" } });

  const pending = await db.campaignContact.findMany({
    where: { campaignId: campaign.id, status: "PENDING" },
    include: { contact: { select: { phone: true, status: true } } },
  });

  let sentCount = 0;
  let failedCount = 0;

  for (const cc of pending) {
    if (cc.contact.status === "OPTED_OUT") {
      await db.campaignContact.update({
        where: { id: cc.id },
        data: { status: "OPTED_OUT" },
      });
      continue;
    }

    try {
      const sid = await sendSms(cc.contact.phone, biz.twilioFromNumber!, cc.messageBody);
      await db.campaignContact.update({
        where: { id: cc.id },
        data: { status: "SENT", twilioSid: sid, sentAt: new Date() },
      });
      await db.event.create({
        data: {
          phone: cc.contact.phone,
          direction: "outbound",
          body: cc.messageBody,
          meta: { campaignId: campaign.id, twilioSid: sid },
        },
      });
      sentCount++;
    } catch (e) {
      await db.campaignContact.update({
        where: { id: cc.id },
        data: { status: "FAILED" },
      });
      failedCount++;
    }
  }

  await db.campaign.update({
    where: { id: campaign.id },
    data: { status: "COMPLETE", sentCount },
  });

  return NextResponse.json({ sent: sentCount, failed: failedCount });
}
