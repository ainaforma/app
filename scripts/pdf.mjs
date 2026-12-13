// Makes public/algorithmes-<edition>.pdf (the corrected algorithms, one A4 page each) from the same
// content as the app. Needs Google Chrome installed. Run: SITE=mandritsara npm run pdf
import { preview, build } from 'vite';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile); // async, so the preview server keeps answering Chrome
import { existsSync } from 'node:fs';
import { SITE, readAll } from './lib.mjs';

const CHROME = process.env.CHROME || [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'
].find((p) => existsSync(p));
if (!CHROME) { console.error('Google Chrome not found (set CHROME=/path/to/chrome).'); process.exit(1); }

if (!readAll('algorithms').length) { console.error(`Edition "${SITE}" has no algorithms: no PDF to make.`); process.exit(1); }
const OUT = `public/algorithmes-${SITE}.pdf`;
await build({ logLevel: 'warn' });
const server = await preview({ preview: { port: 4179, strictPort: true }, logLevel: 'warn' });
const url = `http://localhost:4179/${SITE}/#/imprimer`;
const flags = ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=4000'];
try {
  const { stdout: dom } = await run(CHROME, [...flags, '--dump-dom', url], { timeout: 60000, maxBuffer: 20e6 });
  const sheets = [...dom.matchAll(/class="sheet"[^>]*data-overflow="(\d)"[^>]*data-pt="([\d.]+)"/g)];
  if (!sheets.length) throw new Error('No pages found: is #/imprimer working?');
  const bad = sheets.filter((m) => m[1] === '1');
  console.log('Pages: ' + sheets.length + ', text size per page (pt): ' + sheets.map((m) => m[2]).join(', '));
  if (bad.length) throw new Error(bad.length + ' page(s) do not fit on A4 even at the smallest size. Not saved.');
  await run(CHROME, [...flags, '--print-to-pdf=' + OUT, url], { timeout: 60000 });
  console.log('Saved ' + OUT);
} catch (e) {
  console.error(e.message); process.exitCode = 1;
} finally {
  server.httpServer.close();
}
if (!process.exitCode) await build({ logLevel: 'warn' });
process.exit(process.exitCode || 0);
