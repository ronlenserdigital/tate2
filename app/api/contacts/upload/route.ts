import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { normalizeCSV, normalizeXLSX } from "@/lib/normalize";
import { segmentContacts } from "@/lib/claude";

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const account = await db.account.findUnique({
    where: { clerkUserId: userId },
    include: { business: true },
  });

  if (!account?.business) {
    return NextResponse.json(
      { error: "Complete your business settings first." },
      { status: 400 }
    );
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 });

  const buffer = Buffer.from(await file.arrayBuffer());
  const name = file.name.toLowerCase();

  let normalized;
  try {
    if (name.endsWith(".csv") || name.endsWith(".txt")) {
      normalized = await normalizeCSV(buffer);
    } else if (name.endsWith(".xlsx") || name.endsWith(".xls")) {
      normalized = await normalizeXLSX(buffer);
    } else {
      return NextResponse.json({ error: "Unsupported file type. Use .csv or .xlsx" }, { status: 400 });
    }
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }

  if (!normalized.length) {
    return NextResponse.json({ error: "No valid contacts found in file" }, { status: 400 });
  }

  // Upsert contacts
  let imported = 0;
  let skipped = 0;

  for (const c of normalized) {
    try {
      await db.contact.upsert({
        where: { businessId_phone: { businessId: account.business.id, phone: c.phone } },
        create: {
          businessId: account.business.id,
          name: c.name,
          phone: c.phone,
          email: c.email,
          lastServiceDate: c.lastServiceDate,
          serviceType: c.serviceType,
          totalSpend: c.totalSpend,
          notes: c.notes,
        },
        update: {
          name: c.name,
          email: c.email,
          lastServiceDate: c.lastServiceDate,
          serviceType: c.serviceType,
          totalSpend: c.totalSpend,
          notes: c.notes,
        },
      });
      imported++;
    } catch {
      skipped++;
    }
  }

  // Segment all contacts via Claude
  const allContacts = await db.contact.findMany({
    where: { businessId: account.business.id, status: "ACTIVE" },
    select: {
      id: true,
      name: true,
      lastServiceDate: true,
      serviceType: true,
      totalSpend: true,
      notes: true,
    },
  });

  try {
    const dormantDays = account.business.dormantDays;
    const slim = allContacts.map((c) => ({
      id: c.id,
      name: c.name,
      lastServiceDate: c.lastServiceDate?.toISOString().split("T")[0] ?? null,
      serviceType: c.serviceType,
      totalSpend: c.totalSpend,
      notes: c.notes,
      daysSince: c.lastServiceDate
        ? Math.floor((Date.now() - c.lastServiceDate.getTime()) / 86400000)
        : null,
    }));

    const segments = await segmentContacts(slim, dormantDays);

    for (const s of segments) {
      await db.contact.update({
        where: { id: s.id },
        data: {
          isDormant: s.isDormant,
          priorityScore: s.priorityScore,
          segment: s.segment,
          segmentReason: s.reason,
        },
      });
    }
  } catch {
    // Segmentation failed — contacts are still imported, just unscored
  }

  return NextResponse.json({ imported, skipped });
}
