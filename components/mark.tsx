import { cn } from "@/lib/utils";

type Size = "sm" | "md" | "lg";

const iconSize: Record<Size, string> = {
  sm: "h-[14px] w-[14px]",
  md: "h-[18px] w-[18px]",
  lg: "h-[22px] w-[22px]",
};

/* ────────────────────────────────────────────────────────────── */
/*  RMark — outline frame + return-arrow                          */
/*  The small logomark used in the nav, button lockups, chips.    */
/*  Renders in currentColor so it inherits from its parent.       */
/* ────────────────────────────────────────────────────────────── */

export function RMark({ size = "md", className }: { size?: Size; className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={cn(iconSize[size], className)}
    >
      <rect x="1.5" y="1.5" width="17" height="17" rx="1.25" stroke="currentColor" strokeWidth="1.4" />
      <path d="M14 12.25 H7.25 a2.25 2.25 0 0 1 -2.25 -2.25 V7.75" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      <path d="M3.1 9.25 L5 7.5 L6.9 9.25" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

/* ────────────────────────────────────────────────────────────── */
/*  RMarkSolid — filled tile, cream mark knocked out              */
/*  For dark backgrounds, shop-stamp footers, app-icon moments.   */
/* ────────────────────────────────────────────────────────────── */

const tileSize: Record<Size, string> = {
  sm: "h-[22px] w-[22px]",
  md: "h-[32px] w-[32px]",
  lg: "h-[44px] w-[44px]",
};

export function RMarkSolid({
  size = "md",
  className,
  tone = "work",
}: {
  size?: Size;
  className?: string;
  tone?: "work" | "ink";
}) {
  const tileFill = tone === "work" ? "var(--work-green)" : "var(--ink)";
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={cn(tileSize[size], className)}>
      <rect width="20" height="20" rx="1.8" fill={tileFill} />
      <g fill="none" stroke="var(--cream)" strokeWidth="1.4">
        <rect x="2.4" y="2.4" width="15.2" height="15.2" rx="1" />
        <path d="M13.7 12.15 H7.25 a2.25 2.25 0 0 1 -2.25 -2.25 V7.9" strokeLinecap="square" />
        <path d="M3.1 9.4 L5 7.65 L6.9 9.4" strokeLinecap="square" strokeLinejoin="miter" />
      </g>
    </svg>
  );
}

/* ────────────────────────────────────────────────────────────── */
/*  Wordmark — RMark + Hanken text, for UI chrome                 */
/*  Deliberately delicate. Use for nav, buttons, inline refs.     */
/*  Do NOT replace the face here. See WordmarkDisplay for hero.   */
/* ────────────────────────────────────────────────────────────── */

export function Wordmark({
  size = "md",
  className,
  markOnly = false,
}: {
  size?: Size;
  className?: string;
  markOnly?: boolean;
}) {
  const text: Record<Size, string> = {
    sm: "text-[13px]",
    md: "text-[15px]",
    lg: "text-[17px]",
  };

  if (markOnly) return <RMark size={size} className={className} />;

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <RMark size={size} />
      <span
        className={cn(
          "font-semibold uppercase tracking-[0.18em] leading-none",
          text[size],
        )}
      >
        Revive
      </span>
    </span>
  );
}

/* ────────────────────────────────────────────────────────────── */
/*  Custom letterforms — the "display face"                       */
/*                                                                */
/*  Drawn at cap-height 32, stem-width 5. Condensed industrial    */
/*  sans. Terminals are square-cut. Sharp V apex. Optically       */
/*  tightened around the narrow I.                                */
/*                                                                */
/*  Only used by WordmarkDisplay and DecorativeR below.           */
/* ────────────────────────────────────────────────────────────── */

const Glyphs = {
  R: (
    <g>
      <rect x="0" y="0" width="22" height="5" />
      <rect x="0" y="0" width="5" height="32" />
      <rect x="17" y="0" width="5" height="18" />
      <rect x="0" y="13" width="22" height="5" />
      <polygon points="13,18 18,18 22,32 17,32" />
    </g>
  ),
  E: (
    <g>
      <rect x="0" y="0" width="5" height="32" />
      <rect x="0" y="0" width="22" height="5" />
      <rect x="0" y="13" width="18" height="5" />
      <rect x="0" y="27" width="22" height="5" />
    </g>
  ),
  V: (
    <g>
      <polygon points="0,0 5,0 11,32" />
      <polygon points="17,0 22,0 11,32" />
    </g>
  ),
  I: (
    <g>
      <rect x="0" y="0" width="5" height="32" />
    </g>
  ),
};

/*  Horizontal layout. Gaps of 3 units between wide letters,
 *  tightened to 2 around the narrow I.
 *
 *    R   E   V  I  V   E
 *  0-22 25-47 50-72 74-79 81-103 106-128      */

const wordmarkLayout: Array<{ x: number; g: keyof typeof Glyphs }> = [
  { x: 0, g: "R" },
  { x: 25, g: "E" },
  { x: 50, g: "V" },
  { x: 74, g: "I" },
  { x: 81, g: "V" },
  { x: 106, g: "E" },
];

const WORDMARK_W = 128;
const WORDMARK_H = 32;

/* ────────────────────────────────────────────────────────────── */
/*  StampFilter — subtle edge grain for the "stamped" variant     */
/*  Not a rubber-stamp cliché; just enough to suggest ink on      */
/*  paper rather than pixel-perfect vector.                       */
/* ────────────────────────────────────────────────────────────── */

function StampFilter({ id }: { id: string }) {
  return (
    <defs>
      <filter id={id} x="-2%" y="-8%" width="104%" height="116%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="0.6" />
      </filter>
    </defs>
  );
}

/* ────────────────────────────────────────────────────────────── */
/*  WordmarkDisplay — the big one. Custom letterforms.            */
/*  Use in the marketing hero, the sign-painter moment, print.    */
/* ────────────────────────────────────────────────────────────── */

type DisplaySize = "md" | "lg" | "xl";

const displayHeight: Record<DisplaySize, string> = {
  md: "h-[32px]",
  lg: "h-[56px]",
  xl: "h-[88px]",
};

export function WordmarkDisplay({
  size = "lg",
  className,
  stamped = false,
  shadow = false,
  shadowColor = "rgba(0,0,0,0.38)",
  shadowOffset = [1.4, 2.2],
  title = "Revive",
}: {
  size?: DisplaySize;
  className?: string;
  stamped?: boolean;
  /** Sign-painter two-color shadow: crisp duplicate behind the face. */
  shadow?: boolean;
  /** Color of the shadow layer. Any CSS color. */
  shadowColor?: string;
  /** [dx, dy] in SVG user units (cap-height is 32). */
  shadowOffset?: [number, number];
  title?: string;
}) {
  const filterId = "rv-stamp";
  const filter = stamped ? `url(#${filterId})` : undefined;
  const rotate = stamped ? `rotate(-1.2 ${WORDMARK_W / 2} ${WORDMARK_H / 2})` : undefined;

  const renderGlyphs = (keyPrefix: string) =>
    wordmarkLayout.map(({ x, g }, i) => (
      <g key={`${keyPrefix}-${g}-${i}`} transform={`translate(${x} 0)`}>
        {Glyphs[g]}
      </g>
    ));

  return (
    <svg
      viewBox={`0 0 ${WORDMARK_W} ${WORDMARK_H}`}
      role="img"
      aria-label={title}
      preserveAspectRatio="xMidYMid meet"
      className={cn("inline-block", displayHeight[size], className)}
    >
      {stamped && <StampFilter id={filterId} />}
      <g transform={rotate} filter={filter}>
        {shadow && (
          <g
            transform={`translate(${shadowOffset[0]} ${shadowOffset[1]})`}
            fill={shadowColor}
          >
            {renderGlyphs("shadow")}
          </g>
        )}
        <g fill="currentColor">{renderGlyphs("face")}</g>
      </g>
    </svg>
  );
}

/* ────────────────────────────────────────────────────────────── */
/*  DecorativeR — the oversized R, for hero watermarks and        */
/*  section accents. Use at scale with low opacity.               */
/* ────────────────────────────────────────────────────────────── */

export function DecorativeR({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 22 32"
      aria-hidden="true"
      fill="currentColor"
      preserveAspectRatio="xMidYMid meet"
      className={cn("inline-block", className)}
    >
      {Glyphs.R}
    </svg>
  );
}
