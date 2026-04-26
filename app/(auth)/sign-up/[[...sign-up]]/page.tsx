import { SignUp } from "@clerk/nextjs";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-app flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <Link href="/" className="flex items-center justify-center gap-2 mb-10 group">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[var(--brand)] text-white">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path d="M4 11c0-3.866 3.134-7 7-7 1.5 0 2.5.5 3.5 1.2M16 9c0 3.866-3.134 7-7 7-1.2 0-2.3-.3-3.3-.9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M13.5 3.5l1.5 1.7-2 .2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M6.5 16.5L5 14.8l2-.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-xl font-semibold text-ink tracking-tight">Revive</span>
        </Link>
        <div className="text-center mb-6">
          <h1 className="text-xl font-semibold text-ink">Create your account</h1>
          <p className="text-sm text-muted mt-1">
            <span className="tnum font-medium text-ink">$497</span> setup, then{" "}
            <span className="tnum font-medium text-ink">$247</span>/mo. Cancel anytime.
          </p>
        </div>
        <SignUp
          path="/sign-up"
          routing="path"
          signInUrl="/sign-in"
          fallbackRedirectUrl="/dashboard"
          appearance={{
            variables: {
              colorPrimary: "oklch(0.44 0.14 160)",
              colorText: "oklch(0.18 0.015 150)",
              colorTextSecondary: "oklch(0.45 0.012 150)",
              colorBackground: "oklch(1 0 0)",
              colorInputBackground: "oklch(1 0 0)",
              colorInputText: "oklch(0.18 0.015 150)",
              borderRadius: "0.5rem",
              fontFamily: "var(--font-hanken), system-ui, sans-serif",
            },
            elements: {
              rootBox: "w-full",
              card: "bg-transparent shadow-none border-0 p-0",
              headerTitle: "hidden",
              headerSubtitle: "hidden",
              socialButtonsBlockButton:
                "border border-[var(--border-strong)] text-[var(--ink)] hover:bg-[var(--surface-sunken)]",
              formButtonPrimary:
                "bg-[var(--brand)] hover:bg-[var(--brand-hover)] normal-case font-medium",
              footerActionLink: "text-[var(--brand-ink)] hover:text-[var(--brand)]",
              formFieldInput:
                "border border-[var(--border)] bg-white focus:border-[var(--brand)] focus:ring-2 focus:ring-[color-mix(in_oklch,var(--brand)_14%,transparent)]",
            },
          }}
        />
      </div>
    </div>
  );
}
