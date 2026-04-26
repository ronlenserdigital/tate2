import Link from "next/link";
import type { ReactNode } from "react";

/**
 * /preview layout — wraps every variant with a persistent switcher bar so we
 * can jump between directions without losing scroll position of the browser.
 *
 * The bar is intentionally neutral (dark, utility-grade) so it doesn't
 * contaminate the variant-specific aesthetic below it. Each variant's own
 * header begins directly after this bar.
 */
export default function PreviewLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <PreviewSwitcher />
      {children}
    </div>
  );
}

function PreviewSwitcher() {
  const variants = [
    { slug: "", label: "Index" },
    { slug: "modern-saas", label: "A · Modern SaaS" },
    { slug: "quiet-utility", label: "B · Quiet Utility" },
    { slug: "product-forward", label: "C · Product-Forward" },
  ] as const;

  return (
    <div className="sticky top-0 z-50 bg-neutral-950 text-neutral-200 border-b border-neutral-800">
      <div className="mx-auto max-w-[1400px] px-4 h-11 flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] font-mono">
        <span className="text-neutral-500">PREVIEW</span>
        <span className="text-neutral-700">/</span>
        {variants.map((v) => (
          <Link
            key={v.slug}
            href={v.slug ? `/preview/${v.slug}` : "/preview"}
            className="text-neutral-300 hover:text-white transition-colors"
          >
            {v.label}
          </Link>
        ))}
        <span className="ml-auto text-neutral-500 hidden md:inline">
          Same copy. Different design. Pick one.
        </span>
      </div>
    </div>
  );
}
