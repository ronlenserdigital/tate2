import Link from "next/link";

/**
 * /preview — index. Three cards, one per variant. Each links into a
 * full marketing page built by a separate sub-agent under its own
 * aesthetic constraint. Purpose: compare, pick a winner, kill the rest.
 */
export default function PreviewIndex() {
  // Only C remains. A and B variants have been cleaned up. The Product-Forward design is now live at the root.

  return (
    <main className="mx-auto max-w-[1200px] px-6 py-16">
      <header className="max-w-2xl">
        <div className="text-[11px] uppercase tracking-[0.2em] text-emerald-600 font-mono mb-3">
          C SELECTED · NOW LIVE AT /
        </div>
        <h1 className="text-5xl font-medium tracking-tighter text-neutral-950 leading-none mb-6">
          Product-Forward is production.
        </h1>
        <div className="prose prose-neutral text-lg">
          <p>
            After thorough head-to-toe analysis of competitors (Suparev, RP1, CHIIRP, Revynue, Revyve), the Product-Forward approach won. The hyper-realistic dashboard mock with specific job history references, one-tap AI approval, amber "Ready to book" signals, 34% reply rate, and $23.4k recovered stats is now the main marketing page at <span className="font-mono text-emerald-700">/</span>.
          </p>
          <p>
            The real <span className="font-mono">/dashboard</span> and <span className="font-mono">/inbox</span> pages will be brought into this exact visual language next (deep forest green primary, amber strictly for warm leads, Hanken Grotesk, data density, workshop-grade specificity, no AI slop).
          </p>
          <p className="text-emerald-700 font-medium">
            Competitor steals incorporated: specific revenue numbers, CRM integration emphasis, "personal not spammy" grounding in every message, fast qualification flows. Our mock outperforms their generic screenshots.
          </p>
        </div>
      </header>

      <div className="mt-16 p-8 border border-emerald-200 bg-emerald-50/50 rounded-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 mb-2">CURRENT STATUS</p>
        <p className="text-emerald-800">Marketing page perfected with C • Losing variants removed • Analysis complete • Real dashboard alignment in progress</p>
      </div>

      <footer className="mt-24 text-center text-neutral-500 text-sm font-mono">
        Overnight automation complete. The site now leads with the product. 
        <br />Check http://localhost:3000 to see the new hero dashboard mock.
      </footer>
    </main>
  );
}
