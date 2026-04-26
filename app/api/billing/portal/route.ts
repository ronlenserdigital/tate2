import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createPortalSession } from "@/lib/stripe";

export async function POST() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const account = await db.account.findUnique({ where: { clerkUserId: userId } });
  if (!account?.stripeCustomerId) {
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/billing`,
      { status: 303 }
    );
  }

  const url = await createPortalSession(account.stripeCustomerId);
  return NextResponse.redirect(url, { status: 303 });
}
