import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { handleReply } from "@/lib/claude";
import { sendSms } from "@/lib/twilio";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const from = formData.get("From") as string;
  const to = formData.get("To") as string;
  const body = (formData.get("Body") as string) || "";
  const msgSid = formData.get("MessageSid") as string;

  if (!from || !to) {
    return NextResponse.json({ error: "Missing From or To" }, { status: 400 });
  }

  // Handle STOP / STOPALL — carrier required
  const normalized = body.trim().toUpperCase();
  if (["STOP", "STOPALL", "UNSUBSCRIBE", "CANCEL", "END", "QUIT"].includes(normalized)) {
    await db.contact.updateMany({
      where: { phone: from },
      data: { status: "OPTED_OUT" },
    });
    await db.event.create({
      data: { phone: from, direction: "inbound", body, meta: { action: "opt_out", to } },
    });
    return new NextResponse("<?xml version='1.0'?><Response></Response>", {
      headers: { "Content-Type": "text/xml" },
    });
  }

  // Route by the Twilio number (To field) to find which business owns it
  const business = await db.business.findFirst({
    where: { twilioFromNumber: to },
    include: { account: true },
  });

  if (!business) {
    return new NextResponse("<?xml version='1.0'?><Response></Response>", {
      headers: { "Content-Type": "text/xml" },
    });
  }

  await db.event.create({
    data: { phone: from, direction: "inbound", body, meta: { to, msgSid } },
  });

  // Find the contact in this business
  const contact = await db.contact.findFirst({
    where: { businessId: business.id, phone: from },
  });

  if (!contact) {
    // Unknown number — reply generically
    await sendSms(
      from,
      to,
      `Hey, it's ${business.ownerName} from ${business.name}. How can we help?`
    );
    return new NextResponse("<?xml version='1.0'?><Response></Response>", {
      headers: { "Content-Type": "text/xml" },
    });
  }

  // Load or create conversation
  const existingConv = await db.conversation.findUnique({
    where: { contactId: contact.id },
  });

  const history = (existingConv?.messagesJson as Array<{ role: "user" | "assistant"; content: string }>) || [];

  // Ask Claude for reply
  let reply: string;
  let warmLead: boolean;

  try {
    const result = await handleReply(history, body, {
      ownerName: business.ownerName,
      businessName: business.name,
      voiceNotes: business.voiceNotes,
      calendlyUrl: business.calendlyUrl,
      warmKeywords: business.warmKeywords,
    });
    reply = result.replySms;
    warmLead = result.warmLead;
  } catch {
    reply = `Hey, it's ${business.ownerName}! Got your message — I'll follow up shortly.`;
    warmLead = false;
  }

  // Update conversation history
  const updatedHistory = [
    ...history,
    { role: "user" as const, content: body },
    { role: "assistant" as const, content: reply },
  ];

  await db.conversation.upsert({
    where: { contactId: contact.id },
    create: {
      contactId: contact.id,
      messagesJson: updatedHistory,
      isWarmLead: warmLead,
      lastActivity: new Date(),
    },
    update: {
      messagesJson: updatedHistory,
      isWarmLead: warmLead || (existingConv?.isWarmLead ?? false),
      lastActivity: new Date(),
    },
  });

  // Increment campaign reply count
  await db.campaign.updateMany({
    where: {
      businessId: business.id,
      contacts: { some: { contactId: contact.id } },
    },
    data: { replyCount: { increment: 1 } },
  });

  // Send reply via Twilio
  try {
    const sid = await sendSms(from, to, reply);
    await db.event.create({
      data: { phone: from, direction: "outbound", body: reply, meta: { to, sid } },
    });
  } catch {
    // Log but don't fail the webhook
  }

  // Notify owner if warm lead
  if (warmLead && business.ownerPhone) {
    const preview = body.slice(0, 100);
    const notifyMsg =
      `Revive: ${contact.name} (${from}) is ready to book. They said: "${preview}". ` +
      (business.calendlyUrl ? `Send them: ${business.calendlyUrl}` : "Follow up now.");

    try {
      await sendSms(business.ownerPhone, to, notifyMsg.slice(0, 1600));
      await db.campaign.updateMany({
        where: {
          businessId: business.id,
          contacts: { some: { contactId: contact.id } },
        },
        data: { warmLeads: { increment: 1 } },
      });
    } catch {
      // Notification failure — don't disrupt the reply flow
    }
  }

  return new NextResponse("<?xml version='1.0'?><Response></Response>", {
    headers: { "Content-Type": "text/xml" },
  });
}
