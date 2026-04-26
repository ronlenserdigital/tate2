import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createCheckoutSession } from "@/lib/stripe";

const app = () => process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export async function POST() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await currentUser();
  const email = user?.emailAddresses[0]?.emailAddress ?? "";

  const account = await db.account.findUnique({ where: { clerkUserId: userId } });

  try {
    const url = await createCheckoutSession(
      userId,
      email,
      account?.stripeCustomerId ?? undefined
    );
    return NextResponse.redirect(url, { status: 303 });
  } catch (e) {
    const message =
      e instanceof Error ? e.message : "Checkout could not be started. Check Stripe env vars and price IDs.";
    const redir = new URL("/billing", app());
    redir.searchParams.set("error", "checkout");
    redir.searchParams.set("message", message.slice(0, 200));
    return NextResponse.redirect(redir, { status: 303 });
  }
}
