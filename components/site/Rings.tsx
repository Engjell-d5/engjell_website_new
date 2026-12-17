/**
 * Growth rings, the master artwork (brand book Edition 03, masters/ in
 * docs/redesign-2026-12/brand-book). A server-side port of masters/rings.js,
 * kind C "refined organic", seed 11, R 470: one ring per year from 2013 (age
 * 21) to the current year, widths varying, one shared shape growing outward
 * with slight per-ring variation and an off-centre pith. For 2026 the paths
 * equal masters/rings-*.svg exactly.
 *
 * Rules: crop at the edge, never behind running text or on photos. The
 * tangerine 2015 ring only in the signature variant, only on pine, once per view.
 */

const FIRST_YEAR = 2013;
const SEED = 11;
const R = 470;

function rng(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pathFrom(pts: [number, number][]) {
  return 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + ' Z';
}

/** Kind C rings for the given years, centre (0,0), outer radius about R. */
export function ringPaths(years: number[]): { year: number; d: string }[] {
  const wr = rng(SEED);
  const w = years.map(() => 0.45 + wr() * 1.1);
  const tot = w.reduce((a, b) => a + b, 0);
  const pith = R * 0.06;
  let acc = pith;
  const r = rng(SEED * 7 + 3);
  const H: [number, number, number][] = [
    [2, 0.045, r() * 6.28],
    [3, 0.03, r() * 6.28],
    [5, 0.009, r() * 6.28],
  ];
  // The master draws three more phases here for another treatment; they
  // advance the generator, so they are drawn and discarded to keep it in step.
  r(); r(); r();
  const out: { year: number; d: string }[] = [];
  for (let i = 0; i < years.length; i++) {
    acc += ((R - pith) * w[i]) / tot;
    const rad = acc;
    const t = (i + 1) / years.length;
    const ox = -R * 0.12 * t;
    const oy = R * 0.08 * t;
    const g = 0.35 + 0.65 * t;
    const pr: [number, number, number][] = [
      [4, 0.007 * r(), r() * 6.28],
      [6, 0.004 * r(), r() * 6.28],
    ];
    const pts: [number, number][] = [];
    for (let k = 0; k <= 360; k += 1) {
      const a = (k * Math.PI) / 180;
      let f = 1;
      for (const [n, amp, ph] of H) f += amp * g * Math.sin(n * a + ph);
      for (const [n, amp, ph] of pr) f += amp * Math.sin(n * a + ph);
      pts.push([ox + rad * f * Math.cos(a), oy + rad * f * Math.sin(a)]);
    }
    out.push({ year: years[i], d: pathFrom(pts) });
  }
  return out;
}

const VARIANTS = {
  /** For the black bands: grey hairlines, a light outer ring and 2015 in signal red (Swiss Modernist, 17 Dec 2026). */
  signature: { stroke: '#52525B', outer: '#D4D4D8', highlight: '#D12C20', pith: '#D12C20' },
  /** Signature on white: grey hairlines, an ink outer ring, 2015 in signal red. */
  signatureLight: { stroke: '#A1A1AA', outer: '#111111', highlight: '#D12C20', pith: '#D12C20' },
  /** For white. */
  understatedLight: { stroke: '#E4E4E7', outer: null, highlight: null, pith: '#E4E4E7' },
  /** For the black bands, quieter than the signature. */
  understatedPine: { stroke: '#27272A', outer: null, highlight: null, pith: '#27272A' },
} as const;

export type RingsVariant = keyof typeof VARIANTS;

const HAIRLINE = 1.2;
const OUTER = 2;
const HIGHLIGHT = 3.5;
const FOUNDED = 2015;

/** The rings and their viewBox for every year from 2013 to `year` (RingStory). */
export function ringsGeometry(year = new Date().getFullYear()) {
  const years: number[] = [];
  for (let y = FIRST_YEAR; y <= Math.max(year, FIRST_YEAR); y++) years.push(y);
  const rings = ringPaths(years);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const rg of rings) {
    const n = rg.d.match(/-?\d+\.?\d*/g)!.map(Number);
    for (let i = 0; i + 1 < n.length; i += 2) {
      x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]);
      y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]);
    }
  }
  // Square, centred on the rings, with room for the thick 2015 stroke.
  const side = Math.max(x1 - x0, y1 - y0) + 24;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const viewBox = `${(cx - side / 2).toFixed(1)} ${(cy - side / 2).toFixed(1)} ${side.toFixed(1)} ${side.toFixed(1)}`;
  return { rings, viewBox };
}

export default function Rings({
  variant = 'signature',
  className = '',
  label,
  year = new Date().getFullYear(),
}: {
  variant?: RingsVariant;
  className?: string;
  label?: string;
  year?: number;
}) {
  const years: number[] = [];
  for (let y = FIRST_YEAR; y <= Math.max(year, FIRST_YEAR); y++) years.push(y);
  const rings = ringPaths(years);
  const v = VARIANTS[variant];

  // Bounds from the path coordinates, as the master does.
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const rg of rings) {
    const n = rg.d.match(/-?\d+\.?\d*/g)!.map(Number);
    for (let i = 0; i + 1 < n.length; i += 2) {
      x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]);
      y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]);
    }
  }
  const pad = 8;
  const viewBox = `${(x0 - pad).toFixed(1)} ${(y0 - pad).toFixed(1)} ${(x1 - x0 + 2 * pad).toFixed(1)} ${(y1 - y0 + 2 * pad).toFixed(1)}`;
  const aria =
    label ??
    (v.highlight
      ? `Growth rings, one for every year since ${FIRST_YEAR}; ${FOUNDED}, the year division5 was founded, highlighted.`
      : `Growth rings, one for every year since ${FIRST_YEAR}.`);

  return (
    <svg viewBox={viewBox} className={`block h-auto w-full ${className}`} role="img" aria-label={aria}>
      {rings.map((rg, i) => {
        let stroke: string = v.stroke;
        let width = HAIRLINE;
        if (i === rings.length - 1 && v.outer) {
          stroke = v.outer;
          width = OUTER;
        }
        if (v.highlight && rg.year === FOUNDED) {
          stroke = v.highlight;
          width = HIGHLIGHT;
        }
        return (
          <path
            key={rg.year}
            data-year={rg.year}
            d={rg.d}
            fill="none"
            stroke={stroke}
            strokeWidth={width}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
      <circle cx="0" cy="0" r="3.5" fill={v.pith} />
    </svg>
  );
}
