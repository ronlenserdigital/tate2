import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { CheckCircle2, CreditCard, Lock, AlertTriangle } from "lucide-react";
import s from "./billing.module.css";

export default async function BillingPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const checkoutError =
    searchParams.error === "checkout"
      ? (typeof searchParams.message === "string" ? searchParams.message : "Checkout failed.")
      : null;

  const account = await db.account.findUnique({ where: { clerkUserId: userId } });
  const user = await currentUser();
  const email = user?.emailAddresses[0]?.emailAddress ?? "";

  const status = account?.subscriptionStatus ?? "INACTIVE";
  const isActive = status === "ACTIVE" || status === "SETUP_PAID";

  const stripeReady = Boolean(
    process.env.STRIPE_SECRET_KEY?.trim() && process.env.STRIPE_MONTHLY_PRICE_ID?.trim()
  );
  const isConfigError =
    Boolean(checkoutError) &&
    /missing required env|STRIPE_SECRET|STRIPE_MONTHLY/i.test(checkoutError);

  return (
    <div className={s.wrap}>
      <div className={s.gridFade} aria-hidden />
      <div className={s.inner}>
        <p className={`${s.mono} text-[#8990a1] mb-2`}>Account · billing</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#0a0f1f]">
          Billing
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-[#5b6275]">
          Same plan you saw on the site — setup, then flat monthly. Cancel anytime.
        </p>

        {/* Status first: clean device frame, no errors above it (avoids overlap / clutter) */}
        <div className={`${s.mockShell} mt-8`}>
          <div className={s.chrome}>
            <div className={s.traffic} aria-hidden>
              <span />
              <span />
              <span />
            </div>
            <div className={s.urlPill}>
              <span>
                <Lock className="h-2.5 w-2.5 text-[#10b981]" strokeWidth={2.5} />
                <span className="text-white/50">app.revive.text</span>
                <span className="text-white/90">/billing</span>
              </span>
            </div>
            {isActive ? (
              <span className={`${s.mono} flex items-center gap-1.5 pr-1 text-[9px] text-white/40`}>
                <span className={s.pulseDot} />
                Live
              </span>
            ) : (
              <span className="w-10" aria-hidden />
            )}
          </div>

          <div className="bg-white px-5 py-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[15px] font-semibold text-[#0a0f1f]">Subscription</p>
                <p className="text-xs text-[#8990a1] mt-0.5 truncate max-w-[240px] sm:max-w-sm">
                  {email}
                </p>
              </div>
              <span
                className={`${s.pill} shrink-0 ${isActive ? s.pillOn : s.pillOffLight}`}
              >
                {isActive ? (
                  <>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                    Active
                  </>
                ) : (
                  "Inactive"
                )}
              </span>
            </div>

            <div className="mt-5 pt-5 border-t border-[#e6e8ee]">
              {isActive ? (
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className={`${s.mono} text-[#8990a1]`}>Plan</dt>
                    <dd className="text-[#0a0f1f] font-medium">Revive Monthly</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className={`${s.mono} text-[#8990a1]`}>Price</dt>
                    <dd className="tnum text-[#0a0f1f]">$247 / mo</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className={`${s.mono} text-[#8990a1]`}>Setup fee</dt>
                    <dd className="text-[#14532d] font-medium">Paid</dd>
                  </div>
                </dl>
              ) : (
                <p className="text-sm text-[#5b6275] leading-relaxed">
                  Subscribe to unlock campaigns and the inbox. First run usually pays for the year.
                </p>
              )}
            </div>
          </div>
        </div>

        {!isActive ? (
          <div className={`${s.cardLight} mt-5`}>
            <div className="px-5 py-4 border-b border-[#e6e8ee]">
              <h2 className="text-[0.9375rem] font-semibold text-[#0a0f1f]">Get started</h2>
              <p className="text-sm text-[#5b6275] mt-1 leading-relaxed">
                One setup fee, then a flat monthly. Your Twilio and API usage are separate
                (~$20–$30/mo).
              </p>
            </div>

            {/* Checkout / Stripe messages live with the CTA, not over the device mock */}
            {!stripeReady ? (
              <div
                className="px-5 py-3 border-b border-amber-200/80 bg-amber-50/90 text-sm text-amber-950"
                role="status"
              >
                <p className="font-medium flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
                  Payments not configured
                </p>
                <p className="mt-1.5 text-amber-900/80 text-[13px] leading-relaxed">
                  Add <span className="font-mono text-xs">STRIPE_SECRET_KEY</span> and{" "}
                  <span className="font-mono text-xs">STRIPE_MONTHLY_PRICE_ID</span> to{" "}
                  <span className="font-mono text-xs">.env.local</span> (and restart the dev server).
                  Optionally set <span className="font-mono text-xs">STRIPE_SETUP_PRICE_ID</span> for
                  a separate setup line item.
                </p>
              </div>
            ) : null}

            {stripeReady && checkoutError ? (
              <div
                className={`px-5 py-3 border-b text-sm ${
                  isConfigError
                    ? "border-amber-200/80 bg-amber-50/90 text-amber-950"
                    : "border-rose-200/90 bg-rose-50/95 text-rose-950"
                }`}
                role="alert"
              >
                <p className={`font-medium ${isConfigError ? "text-amber-950" : "text-rose-900"}`}>
                  {isConfigError ? "Checkout can’t start yet" : "Could not start checkout"}
                </p>
                <p
                  className={`mt-1.5 text-[13px] leading-relaxed ${
                    isConfigError ? "text-amber-900/85" : "text-rose-900/80"
                  }`}
                >
                  {checkoutError}
                </p>
                {!isConfigError ? (
                  <p className="mt-2 text-xs text-rose-800/80">
                    If this persists, check Stripe dashboard price IDs and webhook settings.
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="px-5 py-4 space-y-3">
              {[
                "One-time setup: $497 — onboarding + first campaign written with you",
                "Monthly: $247/mo — unlimited campaigns, AI replies, warm lead alerts",
                "Cancel anytime from the Stripe customer portal",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#0a0f1f]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#14532d] shrink-0 mt-0.5" strokeWidth={2} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="px-5 py-4 border-t border-[#e6e8ee] bg-[#f8fafc]">
              <form action="/api/billing/checkout" method="POST">
                <button
                  type="submit"
                  className={s.cta}
                  disabled={!stripeReady}
                  title={
                    !stripeReady
                      ? "Configure STRIPE_SECRET_KEY and STRIPE_MONTHLY_PRICE_ID in .env.local"
                      : undefined
                  }
                >
                  <CreditCard className="h-4 w-4 opacity-90" />
                  Subscribe — <span className="tnum">$497</span> setup +{" "}
                  <span className="tnum">$247/mo</span>
                </button>
                {!stripeReady ? (
                  <p className="mt-2 text-center text-xs text-[#8990a1]">
                    Button enables automatically once Stripe env vars are loaded.
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        ) : (
          <form action="/api/billing/portal" method="POST" className="mt-5">
            <button type="submit" className={`${s.ctaSecondary} w-full sm:w-auto`}>
              <CreditCard className="h-4 w-4" />
              Manage billing &amp; invoices
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
