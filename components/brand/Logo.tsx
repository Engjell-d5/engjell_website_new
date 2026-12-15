/**
 * The ER monogram and the "Engjell Rraklli" wordmark (locked 15 Dec 2026,
 * docs/redesign-2026-12). Every place on the site that shows the mark renders
 * this component, so a redrawn monogram is swapped here, once.
 *
 * Three colour versions only: warm black on paper (default), forest on
 * paper, paper on forest. The mark takes `currentColor`, so set the colour
 * with `tone` (or a text colour on a parent when tone="current").
 */

/** Monogram outline (the bold joined ER), viewBox 0 0 125.83 100. Same path as public/brand/er-monogram-*.svg. */
export const MONOGRAM_PATH =
  'M0 0H21.15V100H0ZM0 0H75V21.15H0ZM0 39.42H38.46V60.58H0ZM0 78.85H41.35V100H0ZM53.85 0H75V100H53.85ZM64.42 0H80.96V21.15H64.42ZM64.42 47.12H80.96V68.27H64.42ZM80.77 0A34.13 34.13 0 0 1 80.77 68.27H80.58V47.12H80.77A12.98 12.98 0 0 0 80.77 21.15H80.58V0ZM75 47.12L98.9 47.12L125.83 100L101.92 100Z';
export const MONOGRAM_RATIO = 125.83 / 100;

const TONES = {
  ink: '#1A1813',
  forest: '#1E6B4F',
  paper: '#F6F4EE',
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
      viewBox="0 0 125.83 100"
      className={`block shrink-0 ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path d={MONOGRAM_PATH} fill={TONES[tone]} />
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
      <Monogram height={height} tone={tone} />
      {/* Montserrat SemiBold, tracking tightened by 1% (brand platform). */}
      <span className="whitespace-nowrap text-[18px] font-semibold leading-none tracking-[-0.01em]">Engjell Rraklli</span>
    </span>
  );
}
