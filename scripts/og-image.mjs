// Builds public/og.jpg, the 1200x630 picture WhatsApp and Google show when someone
// shares a link. It is a photo of the top of the Home page, tidied for a small preview,
// so it always matches the site.
//
//     npm run build && npm run og
//
// Needs Chrome or Chromium on this computer. If it is somewhere unusual:
//     CHROME=/path/to/chrome npm run og
import { execFile, execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';

const OUT = 'public/og.jpg';
const DIST = resolve('dist');
const [W, H] = [1200, 630];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml' };

// What a thumbnail has room for: the name, the sentence, the gifts.
const TIDY = `<style>
  .site-header, .lineup, .yours, .stage__string, .maker, .stage__light { display: none !important; }
  .hero__scene { --g: 316px !important; --dip: 112px !important; } .hero__top { padding-top: 26px !important; } .stage { margin-top: 0 !important; }
  .hero__name { font-size: 176px !important; } .hero__line { font-size: 38px !important; margin-top: 12px !important; }
  /* the page says a clock time here, which would be wrong in a picture */
  .hero__pitch { font-size: 0 !important; margin-top: 16px !important; } .hero__pitch::before { content: 'Personalised gifts, delivered across Pune in 24 hours.'; font-size: 27px; }
  /* with the photo card and the tag gone there is room for more of the gifts */
  .stage__gift[data-o='1'] { --x: 252px !important; --up: .1 !important; --r: -6deg !important; --s: .62 !important; } .stage__gift[data-o='-1'] { --x: -252px !important; --up: .1 !important; --r: 6deg !important; --s: .62 !important; }
  .stage__gift[data-o='2'] { --x: 440px !important; --up: .34 !important; --r: -13deg !important; --s: .56 !important; opacity: 1 !important; } .stage__gift[data-o='-2'] { --x: -440px !important; --up: .34 !important; --r: 13deg !important; --s: .56 !important; opacity: 1 !important; }
  .order { visibility: hidden; }
</style>`;

if (!existsSync(join(DIST, 'index.html'))) { console.error('Run  npm run build  first.'); process.exit(1); }

const which = (c) => { try { execFileSync(c, ['--version'], { stdio: 'ignore' }); return true; } catch { return false; } };
const chrome = [process.env.CHROME, 'chromium', 'google-chrome', 'chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean).find(which);
if (!chrome) { console.error('No Chrome or Chromium found. Set CHROME=/path/to/chrome.'); process.exit(1); }

const server = createServer((req, res) => {
  const path = decodeURIComponent(req.url.split('?')[0]);
  const file = join(DIST, path === '/' ? 'index.html' : path);
  if (!file.startsWith(DIST) || !existsSync(file)) { res.writeHead(404); res.end(); return; }
  res.setHeader('Content-Type', TYPES[extname(file)] || 'application/octet-stream');
  if (!file.endsWith('.html')) { res.end(readFileSync(file)); return; }
  // no Analytics from here, and the sentence as a whole
  const html = readFileSync(file, 'utf8').replace(/<script[^>]*googletagmanager[^>]*><\/script>/g, '').replace('</head>', `${TIDY}</head>`);
  res.end(html);
});
await new Promise((done) => { server.listen(0, '127.0.0.1', done); });

const tmp = mkdtempSync(join(tmpdir(), 'cheerup-og-'));
const shot = join(tmp, 'shot.png');
// taller than the picture, then cropped: some versions of Chrome keep part of the height
await promisify(execFile)(chrome, [
  '--headless=new', '--no-sandbox', '--hide-scrollbars', '--force-prefers-reduced-motion', `--user-data-dir=${join(tmp, 'profile')}`,
  `--window-size=${W},${H + 200}`, '--virtual-time-budget=4000', `--screenshot=${shot}`, `http://127.0.0.1:${server.address().port}/`,
]);
server.close();
await sharp(shot).extract({ left: 0, top: 0, width: W, height: H }).jpeg({ quality: 88, mozjpeg: true }).toFile(OUT);
rmSync(tmp, { recursive: true, force: true });
console.log(`wrote ${OUT}`);
