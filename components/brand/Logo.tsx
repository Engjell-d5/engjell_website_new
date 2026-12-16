/**
 * The ER 01 monogram and the "Engjell Rraklli" wordmark (docs/redesign-2026-12).
 * Engjell chose ER 01 from his logo kit on 16 Dec 2026, replacing the bold
 * joined ER of 15 Dec. Every place on the site that shows the mark renders
 * this component, so a redrawn monogram is swapped here, once.
 *
 * Pine + tangerine palette (16 Dec 2026): the `forest` tone is pine #075143,
 * `ink` graphite #242424, `paper` warm white #FCFBF9. In the lockup the mark
 * is pine and the name graphite. The mark takes `currentColor`, so set the colour
 * with `tone` (or a text colour on a parent when tone="current").
 */

/**
 * Monogram outline (ER 01), viewBox 0 0 113 100. The E and R stand side by
 * side with one straight gap: the R has no stem of its own, its bowl opens
 * into the gap, and the E's bottom arm runs on under the R. Same path as
 * public/brand/er-monogram-*.svg.
 */
export const MONOGRAM_E = 'M0 0H47V20H22V40H47V60H22V80H59V100H0Z';
export const MONOGRAM_R =
  'M56 0H71C91 0 104 11 104 30Q104 46 90 53Q99 57 103 70L113 100H89L80 72Q76 60 65 60H56V40H70C86 40 86 20 70 20H56Z';
export const MONOGRAM_PATH = `${MONOGRAM_E} ${MONOGRAM_R}`;
export const MONOGRAM_RATIO = 113 / 100;

const TONES = {
  ink: '#242424',
  /** Brand book Ink, for single-colour print and stamps only (press kit download). */
  printInk: '#111110',
  forest: '#075143',
  paper: '#FCFBF9',
  current: 'currentColor',
} as const;

export type LogoTone = keyof typeof TONES;

export function Monogram({
  height = 24,
  tone = 'ink',
  className = '',
  title,
}: {
  height?: number;
  tone?: LogoTone;
  className?: string;
  /** Accessible name; omit when the wordmark or a link label already names it. */
  title?: string;
}) {
  return (
    <svg
      width={+(height * MONOGRAM_RATIO).toFixed(2)}
      height={height}
      viewBox="0 0 113 100"
      className={`block shrink-0 ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {/* Two paths, E then R, so the Brand Reveal can move the letters apart. */}
      <path d={MONOGRAM_E} fill={TONES[tone]} className="er-e" />
      <path d={MONOGRAM_R} fill={TONES[tone]} className="er-r" />
    </svg>
  );
}

/** Monogram plus wordmark: the header and footer lockup. */
export default function Logo({
  tone = 'ink',
  height = 24,
  className = '',
}: {
  tone?: LogoTone;
  height?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`} style={{ color: TONES[tone] }}>
      {/* The mark is pine on paper; the name stays graphite. */}
      <Monogram height={height} tone={tone === 'ink' ? 'forest' : tone} />
      {/* Schibsted Grotesk SemiBold, tracking tightened by 1% (brand platform). */}
      <span className="whitespace-nowrap text-[18px] font-semibold leading-none tracking-[-0.01em]">Engjell Rraklli</span>
    </span>
  );
}
