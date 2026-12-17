/**
 * Shared by the lead-magnet builds (scripts/build-playbook.ts, scripts/build-ai-guide.ts):
 * finds a local Chrome or Edge, inlines Google Fonts into an HTML page and prints it to PDF.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

export function findBrowser(): string {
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
export async function inlineFonts(html: string): Promise<string> {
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

export function run(browser: string, args: string[]) {
  const res = spawnSync(browser, args, { encoding: 'utf8', timeout: 120_000 });
  if (res.status !== 0 && res.status !== null) {
    throw new Error(`${browser} exited with ${res.status}: ${res.stderr}`);
  }
}

/** Headless flags shared by every render; `work` holds the throwaway browser profile. */
export function baseArgs(work: string): string[] {
  return [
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
}

/** Prints a file URL to PDF with no header or footer. */
export function printPdf(browser: string, work: string, url: string, pdf: string) {
  run(browser, [...baseArgs(work), '--no-pdf-header-footer', '--print-to-pdf-no-header', `--print-to-pdf=${pdf}`, url]);
  if (!existsSync(pdf)) throw new Error('The browser wrote no PDF.');
}
