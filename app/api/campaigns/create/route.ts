import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { generateMessages } from "@/lib/claude";

export const maxDuration = 300;

export async function POST() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const account = await db.account.findUnique({
    where: { clerkUserId: userId },
    include: { business: true },
  });

  if (!account?.business) {
    return NextResponse.json({ error: "Complete business settings first." }, { status: 400 });
  }

  const biz = account.business;

  if (!biz.twilioFromNumber) {
    return NextResponse.json(
      { error: "Add your Twilio number in Settings before creating a campaign." },
      { status: 400 }
    );
  }

  const dormantContacts = await db.contact.findMany({
    where: {
      businessId: biz.id,
      isDormant: true,
      status: "ACTIVE",
    },
    orderBy: [{ priorityScore: "desc" }],
    take: 200,
  });

  if (dormantContacts.length === 0) {
    return NextResponse.json(
      { error: "No dormant contacts found. Upload a contact list first." },
      { status: 400 }
    );
  }

  const campaign = await db.campaign.create({
    data: { businessId: biz.id, status: "GENERATING" },
  });

  const inputs = dormantContacts.map((c) => ({
    id: c.id,
    name: c.name,
    lastServiceDate: c.lastServiceDate?.toISOString().split("T")[0] ?? null,
    serviceType: c.serviceType,
    totalSpend: c.totalSpend,
    notes: c.notes,
    segmentReason: c.segmentReason,
  }));

  let messages;
  try {
    messages = await generateMessages(inputs, {
      ownerName: biz.ownerName,
      businessName: biz.name,
      voiceNotes: biz.voiceNotes,
      calendlyUrl: biz.calendlyUrl,
    });
  } catch (e) {
    await db.campaign.delete({ where: { id: campaign.id } });
    return NextResponse.json(
      { error: "Claude message generation failed: " + (e as Error).message },
      { status: 500 }
    );
  }

  const byContactId = Object.fromEntries(messages.map((m) => [m.id, m.message]));

  const campaignContacts = dormantContacts
    .filter((c) => byContactId[c.id])
    .map((c) => ({
      campaignId: campaign.id,
      contactId: c.id,
      messageBody: byContactId[c.id],
    }));

  await db.campaignContact.createMany({ data: campaignContacts });

  await db.campaign.update({
    where: { id: campaign.id },
    data: { status: "READY" },
  });

  return NextResponse.json({ campaignId: campaign.id });
}
