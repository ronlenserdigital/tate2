import Stripe from "stripe";

function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v?.trim()) {
    throw new Error(`Missing required env: ${name}`);
  }
  return v.trim();
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

export async function createCheckoutSession(
  clerkUserId: string,
  email: string,
  customerId?: string
): Promise<string> {
  requireEnv("STRIPE_SECRET_KEY");
  const monthlyId = requireEnv("STRIPE_MONTHLY_PRICE_ID");
  const setupId = process.env.STRIPE_SETUP_PRICE_ID?.trim();

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [
    ...(setupId
      ? [{ price: setupId, quantity: 1 } satisfies Stripe.Checkout.SessionCreateParams.LineItem]
      : []),
    { price: monthlyId, quantity: 1 },
  ];

  const baseParams: Omit<Stripe.Checkout.SessionCreateParams, "line_items"> = {
    mode: "subscription",
    customer: customerId || undefined,
    customer_email: customerId ? undefined : email,
    client_reference_id: clerkUserId,
    metadata: { clerkUserId },
    success_url: `${appUrl}/dashboard?welcome=1`,
    cancel_url: `${appUrl}/billing`,
  };

  let session: Stripe.Response<Stripe.Checkout.Session>;
  try {
    session = await stripe.checkout.sessions.create({
      ...baseParams,
      line_items: lineItems,
    });
  } catch (e) {
    // One-time + recurring in the same subscription checkout can fail if the
    // setup price is not configured as a valid add-on; fall back to monthly only.
    if (setupId && lineItems.length > 1) {
      session = await stripe.checkout.sessions.create({
        ...baseParams,
        line_items: [{ price: monthlyId, quantity: 1 }],
      });
    } else {
      throw e;
    }
  }

  if (!session.url) {
    throw new Error("Stripe Checkout did not return a session URL");
  }
  return session.url;
}

export async function createPortalSession(customerId: string): Promise<string> {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${appUrl}/billing`,
  });
  return session.url;
}
