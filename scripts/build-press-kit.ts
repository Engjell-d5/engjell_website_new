/**
 * Builds public/press/engjell-rraklli-press-kit.zip from files in the repo:
 * press photos, the ER monogram and lockups (SVG plus transparent PNG) and the bios.
 *
 *   npx tsx scripts/build-press-kit.ts
 *
 * Run it again whenever a press photo, a logo file or a bio changes.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { deflateRawSync } from 'node:zlib';
import sharp from 'sharp';
import { BIOS, wordCount } from '../lib/bio';

const ROOT = join(__dirname, '..');
const OUT = join(ROOT, 'public/press/engjell-rraklli-press-kit.zip');
const DIR = 'engjell-rraklli-press-kit/';

const PHOTOS: [string, string][] = [
  ['hero-portrait.jpg', 'engjell-rraklli-portrait.jpg'],
  ['jury-albanian-skills-2024.jpg', 'engjell-rraklli-jury-albanian-skills-2024.jpg'],
  ['stage.jpg', 'engjell-rraklli-on-stage-pristina-2023.jpg'],
  ['quote-conversation.jpg', 'engjell-rraklli-kosict-2023.jpg'],
];

// [file in public/brand, name in the kit, PNG height in px]
const LOGOS: [string, string, number][] = [
  ['er-monogram-red', 'er-monogram-red', 1000],
  ['er-monogram-white', 'er-monogram-white', 1000],
  ['er-monogram-ink', 'er-monogram-ink', 1000],
  ['er-lockup-horizontal-red', 'er-lockup-horizontal-red', 400],
  ['er-lockup-horizontal-white', 'er-lockup-horizontal-white', 400],
  ['er-lockup-horizontal-ink', 'er-lockup-horizontal-ink', 400],
  ['er-lockup-stacked-red', 'er-lockup-stacked-red', 800],
  ['er-lockup-stacked-white', 'er-lockup-stacked-white', 800],
  ['er-lockup-stacked-ink', 'er-lockup-stacked-ink', 800],
];

const README = `Engjell Rraklli: press kit
https://engjellrraklli.com/press

photos/  Press photos, JPG.
logo/    The ER monogram and the full lockup (ER with the name), as SVG and transparent PNG:
         red #D12C20 (the name in ink #111111) on light backgrounds, white on black, red or dark photos,
         ink #111111 for single-colour print only.
         Keep the proportions. Don't stretch, outline, recolour or add effects.
bios.txt Short, medium and long bios, ready to paste.

Questions, interviews and bookings: info@engjellrraklli.com
`;

function biosText(): string {
  return [
    'Engjell Rraklli: bios',
    '',
    ...(['short', 'medium', 'long'] as const).flatMap((k) => [
      `${k[0].toUpperCase()}${k.slice(1)} (${wordCount(BIOS[k])} words)`,
      BIOS[k],
      '',
    ]),
    'Name: Engjell Rraklli (in Albanian, Engjëll Rraklli). Please spell "division5" and "divisionAI" with a lowercase d.',
    'More: https://engjellrraklli.com/press',
    '',
  ].join('\n');
}

/* A minimal ZIP writer: JPG and PNG stored, text deflated, fixed timestamps so the output is repeatable. */
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
const DOS_TIME = 0; // 00:00
const DOS_DATE = ((2026 - 1980) << 9) | (12 << 5) | 17; // 17 Dec 2026

function zip(entries: { name: string; data: Buffer }[]): Buffer {
  const locals: Buffer[] = [];
  const centrals: Buffer[] = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, 'utf8');
    const store = /\.(jpe?g|png)$/i.test(name);
    const body = store ? data : deflateRawSync(data, { level: 9 });
    const method = store ? 0 : 8;
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(DOS_TIME, 10);
    local.writeUInt16LE(DOS_DATE, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(body.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(method, 10);
    central.writeUInt16LE(DOS_TIME, 12);
    central.writeUInt16LE(DOS_DATE, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(body.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt32LE(name.endsWith('/') ? 0x10 : 0, 38);
    central.writeUInt32LE(offset, 42);
    locals.push(local, nameBuf, body);
    centrals.push(central, nameBuf);
    offset += local.length + nameBuf.length + body.length;
  }
  const cd = Buffer.concat(centrals);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cd.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, cd, end]);
}

async function main() {
  const entries: { name: string; data: Buffer }[] = [
    { name: DIR + 'README.txt', data: Buffer.from(README, 'utf8') },
    { name: DIR + 'bios.txt', data: Buffer.from(biosText(), 'utf8') },
  ];
  for (const [src, name, height] of LOGOS) {
    const svg = readFileSync(join(ROOT, 'public/brand', src + '.svg'));
    const vb = svg.toString('utf8').match(/viewBox="([^"]+)"/)![1].split(/\s+/).map(Number);
    const density = (72 * height) / vb[3];
    const png = await sharp(svg, { density }).png({ compressionLevel: 9 }).toBuffer();
    entries.push({ name: `${DIR}logo/${name}.svg`, data: svg }, { name: `${DIR}logo/${name}.png`, data: png });
  }
  for (const [src, name] of PHOTOS) {
    entries.push({ name: `${DIR}photos/${name}`, data: readFileSync(join(ROOT, 'public/photos', src)) });
  }
  mkdirSync(join(ROOT, 'public/press'), { recursive: true });
  const out = zip(entries);
  writeFileSync(OUT, out);
  console.log(`${OUT}: ${entries.length} files, ${(out.length / 1024 / 1024).toFixed(2)} MB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
