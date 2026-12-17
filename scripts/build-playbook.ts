/**
 * Renders the playbook from content/lead-magnets/scaling-playbook.html:
 *   public/downloads/scaling-a-service-business-with-ai.pdf  (the download)
 *   public/playbook/page-NN.webp                              (the previews on /playbook)
 *
 *   npx tsx scripts/build-playbook.ts
 *
 * Needs Chrome or Edge on the machine (set CHROME_PATH to use another one) and
 * internet access once, to fetch the two Google fonts it inlines.
 */
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { baseArgs, findBrowser, inlineFonts, printPdf, run } from './print-html';

const ROOT = join(__dirname, '..');
const SOURCE = join(ROOT, 'content/lead-magnets/scaling-playbook.html');
const PDF = join(ROOT, 'public/downloads/scaling-a-service-business-with-ai.pdf');
const PREVIEW_DIR = join(ROOT, 'public/playbook');
/** Page 1 is the cover (PlaybookCover); the others are the look-inside row (PEEK in app/playbook/page.tsx). */
const PREVIEW_PAGES = [1, 2, 3, 9];
const PREVIEW_WIDTH = 900;

/** Inlines every relative img src (the ER mark, the rings) as a data URL. */
function inlineImages(html: string): string {
  return html.replace(/src="(\.\.?\/[^"]+\.svg)"/g, (_, rel: string) => {
    const file = resolve(dirname(SOURCE), rel);
    return `src="data:image/svg+xml;base64,${readFileSync(file).toString('base64')}"`;
  });
}

async function main() {
  const browser = findBrowser();
  console.log(`Using ${browser}`);
  const work = mkdtempSync(join(tmpdir(), 'playbook-'));
  try {
    const html = inlineImages(await inlineFonts(readFileSync(SOURCE, 'utf8')));
    const page = join(work, 'playbook.html');
    writeFileSync(page, html);
    const url = pathToFileURL(page).href;
    const base = baseArgs(work);

    mkdirSync(dirname(PDF), { recursive: true });
    printPdf(browser, work, url, PDF);
    console.log(`${PDF}: ${(readFileSync(PDF).length / 1024).toFixed(0)} KB`);

    mkdirSync(PREVIEW_DIR, { recursive: true });
    for (const n of PREVIEW_PAGES) {
      const png = join(work, `p${n}.png`);
      // A4 at 96 dpi is 794 x 1123 CSS px; the page CSS shows only the #pN page on screen.
      run(browser, [...base, '--window-size=794,1123', '--force-device-scale-factor=2', `--screenshot=${png}`, `${url}#p${n}`]);
      const out = join(PREVIEW_DIR, `page-${String(n).padStart(2, '0')}.webp`);
      await sharp(png).resize({ width: PREVIEW_WIDTH }).webp({ quality: 82 }).toFile(out);
      console.log(out);
    }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
