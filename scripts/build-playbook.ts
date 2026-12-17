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
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import sharp from 'sharp';

const ROOT = join(__dirname, '..');
const SOURCE = join(ROOT, 'content/lead-magnets/scaling-playbook.html');
const PDF = join(ROOT, 'public/downloads/scaling-a-service-business-with-ai.pdf');
const PREVIEW_DIR = join(ROOT, 'public/playbook');
/** Page 1 is the cover (PlaybookCover); the others are the look-inside row (PEEK in app/playbook/page.tsx). */
const PREVIEW_PAGES = [1, 2, 3, 9];
const PREVIEW_WIDTH = 900;

function findBrowser(): string {
  const local = process.env.LOCALAPPDATA ?? '';
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    local && join(local, 'Google\\Chrome\\Application\\chrome.exe'),
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];
  const found = candidates.find((p) => p && existsSync(p));
  if (!found) throw new Error('No Chrome or Edge found. Set CHROME_PATH.');
  return found;
}

/**
 * Replaces the Google Fonts stylesheet link with the same CSS, fonts inlined as data URLs.
 * Fetched without a browser user agent on purpose: Google then serves static TrueType
 * instances per weight, which Chrome embeds as real fonts (a variable font becomes Type 3).
 */
async function inlineFonts(html: string): Promise<string> {
  const link = html.match(/<link rel="stylesheet" href="(https:\/\/fonts\.googleapis\.com\/[^"]+)">/);
  if (!link) return html;
  const cssUrl = link[1].replace(/&amp;/g, '&');
  let css = await (await fetch(cssUrl)).text();
  const urls = Array.from(new Set(css.match(/https:\/\/fonts\.gstatic\.com\/[^)\s]+/g) ?? []));
  for (const url of urls) {
    const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
    const type = url.endsWith('.woff2') ? 'font/woff2' : 'font/ttf';
    css = css.split(url).join(`data:${type};base64,${buf.toString('base64')}`);
  }
  if (!urls.length) throw new Error('Google Fonts returned no font files.');
  return html.replace(link[0], `<style>\n${css}</style>`);
}

/** Inlines every relative img src (the ER mark, the rings) as a data URL. */
function inlineImages(html: string): string {
  return html.replace(/src="(\.\.?\/[^"]+\.svg)"/g, (_, rel: string) => {
    const file = resolve(dirname(SOURCE), rel);
    return `src="data:image/svg+xml;base64,${readFileSync(file).toString('base64')}"`;
  });
}

function run(browser: string, args: string[]) {
  const res = spawnSync(browser, args, { encoding: 'utf8', timeout: 120_000 });
  if (res.status !== 0 && res.status !== null) {
    throw new Error(`${browser} exited with ${res.status}: ${res.stderr}`);
  }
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
    const base = [
      '--headless',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--hide-scrollbars',
      '--run-all-compositor-stages-before-draw',
      '--virtual-time-budget=8000',
      `--user-data-dir=${join(work, 'profile')}`,
      ...(process.platform === 'linux' ? ['--no-sandbox'] : []),
    ];

    mkdirSync(dirname(PDF), { recursive: true });
    run(browser, [...base, '--no-pdf-header-footer', '--print-to-pdf-no-header', `--print-to-pdf=${PDF}`, url]);
    if (!existsSync(PDF)) throw new Error('The browser wrote no PDF.');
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
