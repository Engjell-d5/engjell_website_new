/**
 * The ER monogram and the "Engjell Rraklli" wordmark (locked 15 Dec 2026,
 * docs/redesign-2026-12). Every place on the site that shows the mark renders
 * this component, so a redrawn monogram is swapped here, once.
 *
 * Three colour versions only: warm black on paper (default), forest on
 * paper, paper on forest. The mark takes `currentColor`, so set the colour
 * with `tone` (or a text colour on a parent when tone="current").
 */

/** Monogram outline, viewBox 0 0 135.38 100. Same path as public/brand/er-monogram-*.svg. */
export const MONOGRAM_PATH =
  'M0 0H15V100H0ZM0 0H101V13.5H0ZM0 43.25H50V56.75H0ZM0 86.5H60V100H0ZM72 0H87V100H72ZM101 0A32.38 28.38 0 0 1 101 56.75H79.5V43.25H101A17.68 14.88 0 0 0 101 13.5H79.5V0ZM89 50L106.5 50L135.38 100L117.53 100Z';
export const MONOGRAM_RATIO = 135.38 / 100;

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
      viewBox="0 0 135.38 100"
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
