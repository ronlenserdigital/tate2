import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { db } from "@/lib/db";
import type Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature") ?? "";

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const clerkUserId = session.metadata?.clerkUserId ?? session.client_reference_id;
      if (!clerkUserId) break;

      await db.account.update({
        where: { clerkUserId },
        data: {
          stripeCustomerId: session.customer as string,
          subscriptionStatus: "SETUP_PAID",
        },
      });
      break;
    }

    case "customer.subscription.created":
    case "customer.subscription.updated": {
      const sub = event.data.object as Stripe.Subscription;
      const account = await db.account.findFirst({
        where: { stripeCustomerId: sub.customer as string },
      });
      if (!account) break;

      const status =
        sub.status === "active" || sub.status === "trialing" ? "ACTIVE" : "INACTIVE";

      await db.account.update({
        where: { id: account.id },
        data: { subscriptionStatus: status as "ACTIVE" | "INACTIVE" },
      });
      break;
    }

    case "customer.subscription.deleted": {
      const sub = event.data.object as Stripe.Subscription;
      const account = await db.account.findFirst({
        where: { stripeCustomerId: sub.customer as string },
      });
      if (!account) break;

      await db.account.update({
        where: { id: account.id },
        data: { subscriptionStatus: "CANCELED" },
      });
      break;
    }
  }

  return NextResponse.json({ received: true });
}
