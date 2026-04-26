import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google";

/**
 * Product-Forward variant typography.
 *
 * Inter is the universal modern product-UI sans — it's what Notion,
 * Linear, Vercel, and nearly every AI-tool pitch on the internet
 * reaches for. It's the "this is a real piece of software" font.
 *
 * JetBrains Mono is reserved for anything that needs to feel
 * product-precise: timestamps inside the inbox mock, URL bars,
 * keyboard shortcuts, numeric stat values, status labels. Using
 * a monospace for those moments is a core tell of the "this is
 * a real tool" aesthetic this variant is chasing.
 *
 * Both fonts scope via CSS variable on the variant root so nothing
 * leaks outward into neighbouring routes.
 */
export const pfSans = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--pf-font-sans",
  display: "swap",
});

export const pfMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--pf-font-mono",
  display: "swap",
});
