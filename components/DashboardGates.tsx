"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLayoutEffect, type ReactNode } from "react";

type Role = "CLIENT" | "ADMIN";

/**
 * Path-based gating for the dashboard. We intentionally use the browser
 * pathname — not a middleware-injected header — because custom request
 * headers are not always visible in RSC, which used to make
 * `headers().get("x-pathname")` empty, trigger spurious /billing redirects,
 * and even redirect loops. Client pathname is the source of truth.
 *
 * Inactive paying clients may access /billing and /settings (onboarding) only;
 * they are nudged to /billing for everything else.
 */
export function DashboardGates({
  role,
  subscriptionStatus,
  hasOnboarding,
  children,
}: {
  role: Role;
  subscriptionStatus: string;
  hasOnboarding: boolean;
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "";
  const router = useRouter();

  const isSubscribed =
    subscriptionStatus === "ACTIVE" || subscriptionStatus === "SETUP_PAID";
  const needsBilling = role === "CLIENT" && !isSubscribed;

  const isBilling =
    pathname === "/billing" || pathname.startsWith("/billing/");
  const isSettings =
    pathname === "/settings" || pathname.startsWith("/settings/");
  const allowedWhileInactive = isBilling || isSettings;

  useLayoutEffect(() => {
    if (needsBilling && !allowedWhileInactive) {
      router.replace("/billing");
    }
  }, [needsBilling, allowedWhileInactive, router]);

  const showOnboarding =
    hasOnboarding && !isSettings && !isBilling;

  if (needsBilling && !allowedWhileInactive) {
    return (
      <div className="px-8 py-10 max-w-6xl mx-auto flex min-h-[40vh] items-center justify-center text-sm text-muted">
        Redirecting to billing…
      </div>
    );
  }

  return (
    <>
      {showOnboarding && (
        <div className="notice-bar">
          <div className="max-w-6xl mx-auto px-8 py-3 flex items-center gap-5">
            <span className="label-mono text-[var(--warm-ink)]">Notice</span>
            <span
              className="h-3 w-px bg-[color-mix(in_oklch,var(--warm-ink)_35%,transparent)]"
              aria-hidden
            />
            <p className="text-[0.8125rem] text-ink flex-1">
              Finish your profile so we can write messages in your voice.
            </p>
            <Link
              href="/settings"
              className="label-mono text-[var(--warm-ink)] hover:text-ink transition-colors whitespace-nowrap"
            >
              Set up →
            </Link>
          </div>
        </div>
      )}
      <div className="px-8 py-10 max-w-6xl mx-auto">{children}</div>
    </>
  );
}
