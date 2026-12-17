/**
 * Renders the free AI guide, "Will AI 10x your business?", in English and Albanian:
 *   content/lead-magnets/will-ai-10x-your-business.html    -> public/downloads/will-ai-10x-your-business.pdf
 *   content/lead-magnets/will-ai-10x-your-business-sq.html -> public/downloads/a-do-ta-beje-ai-biznesin-tuaj-x10.pdf
 * (the files lib/ai-guide.ts links).
 *
 *   npx tsx scripts/build-ai-guide.ts
 *
 * Needs Chrome or Edge on the machine (set CHROME_PATH to use another one) and
 * internet access once, to fetch the two Google fonts it inlines.
 */
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { findBrowser, inlineFonts, printPdf } from './print-html';

const ROOT = join(__dirname, '..');
const GUIDES: [string, string][] = [
  ['content/lead-magnets/will-ai-10x-your-business.html', 'public/downloads/will-ai-10x-your-business.pdf'],
  ['content/lead-magnets/will-ai-10x-your-business-sq.html', 'public/downloads/a-do-ta-beje-ai-biznesin-tuaj-x10.pdf'],
];

async function main() {
  const browser = findBrowser();
  console.log(`Using ${browser}`);
  const work = mkdtempSync(join(tmpdir(), 'ai-guide-'));
  try {
    for (const [src, out] of GUIDES) {
      const html = await inlineFonts(readFileSync(join(ROOT, src), 'utf8'));
      const page = join(work, 'guide.html');
      writeFileSync(page, html);
      const pdf = join(ROOT, out);
      mkdirSync(dirname(pdf), { recursive: true });
      printPdf(browser, work, pathToFileURL(page).href, pdf);
      console.log(`${pdf}: ${(readFileSync(pdf).length / 1024).toFixed(0)} KB`);
    }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
