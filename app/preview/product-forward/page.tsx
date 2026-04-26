import { pfSans, pfMono } from "./fonts";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { HowItWorks } from "./HowItWorks";
import { Numbers } from "./Numbers";
import { BuiltFor } from "./BuiltFor";
import { Pricing } from "./Pricing";
import { Objections } from "./Objections";
import { FinalCta } from "./FinalCta";
import { SiteFooter } from "./SiteFooter";
import s from "./styles.module.css";

/**
 * /preview/product-forward
 *
 * Variant C — "Product-Forward."
 *
 * Aesthetic DNA: Notion landing · Arc · Linear · Raycast · Superhuman
 * · modern AI-tool pitches (cursor.sh, factory.ai, warp.dev).
 *
 * The thesis is show-don't-tell. The marketing page pitches Revive by
 * BUILDING Revive inline:
 *  - A massive, annotated, believable inbox mock is the hero
 *  - Each "How it works" step ships a tiny UI card of that step
 *  - The numbers section is rendered as a live analytics report
 *  - Pricing carries a miniature dashboard inside the featured tier
 *  - The final CTA includes one more product peek
 *
 * Every pixel of every UI mock on this page is authored in JSX + CSS
 * + SVG — no screenshots, no images, no iframes.
 *
 * Fonts and theme tokens are scoped to this page's root so nothing
 * leaks into the rest of the app.
 */
export default function ProductForwardPreview() {
  return (
    <div
      className={`${pfSans.variable} ${pfMono.variable} ${s.root} relative isolate min-h-screen`}
    >
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Numbers />
        <BuiltFor />
        <Pricing />
        <Objections />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
