/**
 * Swiss Modernist logo files (17 Dec 2026): the ER monogram, the full lockup
 * (ER with ENGJELL RRAKLLI in Inter Bold capitals, outlined so no font is needed)
 * and the avatars, in red, white and ink. Written to public/brand.
 *
 *   node docs/redesign-2026-12/brand-book/masters/make-lockup-swiss.cjs Inter-Bold.ttf [outdir]
 *
 * The font is Inter Bold as a static TrueType file: Google Fonts serves one at
 * https://fonts.googleapis.com/css2?family=Inter:wght@700 when fetched without a
 * browser user agent. (The site's own variable woff2 files in .next/static/media
 * can't be set to Bold by this fontkit.) Uses the fontkit that ships inside
 * Next.js, so nothing extra to install.
 *
 * Proportions follow the site header: name cap height 45% of the mark, gap 50%
 * of the mark, capitals centred on it, tracking 0.01em. Stacked: two lines,
 * cap 38, first cap top on the mark top, last baseline on the mark bottom.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..', '..', '..');
const fk = require(path.join(ROOT, 'node_modules/next/dist/compiled/@next/font/dist/fontkit/index.js')).default;
const createFont = typeof fk === 'function' ? fk : fk.create; // the bundled build exports create() itself
const FONT = process.argv[2];
const OUT = process.argv[3] || path.join(ROOT, 'public/brand');
if (!FONT) throw new Error('Pass the path to an Inter font file.');

const ER = 'M0 0H47V20H22V40H47V60H22V80H59V100H0Z M56 0H71C91 0 104 11 104 30Q104 46 90 53Q99 57 103 70L113 100H89L80 72Q76 60 65 60H56V40H70C86 40 86 20 70 20H56Z';
const base = createFont(fs.readFileSync(FONT));
const font = base.variationAxes && base.variationAxes.wght ? base.getVariation({ wght: 700 }) : base;
const UPEM = font.unitsPerEm;
const CAP = font.capHeight;

const RED = '#D12C20';
const INK = '#111111';
const WHITE = '#FFFFFF';
// [suffix, mark colour, name colour]
const TONES = [
  ['red', RED, INK],
  ['white', WHITE, WHITE],
  ['ink', INK, INK],
];

const fmt = (d) => d.replace(/-?\d+\.\d+/g, (n) => (+n).toFixed(2).replace(/\.?0+$/, ''));

/** Outlines text with cap height capH, starting at x0 on the given baseline. */
function textPath(txt, capH, x0, baseline, trackEm = 0.01) {
  const run = font.layout(txt, ['kern']);
  const s = capH / CAP;
  let x = 0;
  const parts = [];
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  run.glyphs.forEach((g, i) => {
    const pos = run.positions[i];
    const tx = x0 + s * (x + pos.xOffset);
    const ty = baseline - s * pos.yOffset;
    const p = g.path.transform(s, 0, 0, -s, tx, ty);
    const b = p.bbox;
    if (isFinite(b.minX)) {
      minX = Math.min(minX, b.minX); maxX = Math.max(maxX, b.maxX);
      minY = Math.min(minY, b.minY); maxY = Math.max(maxY, b.maxY);
    }
    parts.push(p.toSVG());
    x += pos.xAdvance + (i < run.glyphs.length - 1 ? trackEm * UPEM : 0);
  });
  return { d: fmt(parts.join('')), bounds: [minX, minY, maxX, maxY] };
}

const svg = (vb, w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" role="img" aria-label="Engjell Rraklli"><title>Engjell Rraklli</title>${body}</svg>\n`;

fs.mkdirSync(OUT, { recursive: true });
const write = (name, content) => {
  fs.writeFileSync(path.join(OUT, name), content);
  console.log(name);
};

// Horizontal: mark 100 high, name capitals centred on it.
const CAP_H = 45, GAP = 50;
const h = textPath('ENGJELL RRAKLLI', CAP_H, 113 + GAP, 50 + CAP_H / 2);
const W = h.bounds[2];
// Stacked: two lines.
const CAP_S = 38, GAP_S = 40;
const a = textPath('ENGJELL', CAP_S, 113 + GAP_S, CAP_S);
const b = textPath('RRAKLLI', CAP_S, 113 + GAP_S, 100);
const W2 = Math.max(a.bounds[2], b.bounds[2]);

for (const [suffix, mark, name] of TONES) {
  write(`er-monogram-${suffix}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Engjell Rraklli" viewBox="0 0 113 100" width="113" height="100"><path d="${ER}" fill="${mark}"/></svg>\n`);
  write(`er-lockup-horizontal-${suffix}.svg`, svg(`0 0 ${W.toFixed(2)} 100`, W, 100, `<path fill="${mark}" d="${ER}"/><path fill="${name}" d="${h.d}"/>`));
  write(`er-lockup-stacked-${suffix}.svg`, svg(`0 0 ${W2.toFixed(2)} 100`, W2, 100, `<path fill="${mark}" d="${ER}"/><path fill="${name}" d="${a.d}"/><path fill="${name}" d="${b.d}"/>`));
}

// Avatars, square (platforms crop them to a circle themselves): the mark at the favicon's proportions.
const AV = '-22.65 -29.15 158.3 158.3';
const avatar = (bg, fg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Engjell Rraklli" viewBox="${AV}" width="512" height="512"><rect x="-22.65" y="-29.15" width="158.3" height="158.3" fill="${bg}"/><path d="${ER}" fill="${fg}"/></svg>\n`;
write('avatar-red.svg', avatar(RED, WHITE));
write('avatar-light.svg', avatar(WHITE, RED));
write('avatar-ink.svg', avatar(INK, RED));

console.log('horizontal', W.toFixed(2), 'x 100; stacked', W2.toFixed(2), 'x 100; name bounds', h.bounds.map((n) => n.toFixed(1)).join(' '));
