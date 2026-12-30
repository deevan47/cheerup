// Turns the numbered files in /images (1.png, 2.png, ...) into the site's photos.
//
// Nothing to run and nothing to register: save a file with the right number and the
// matching space on the site fills itself. Which number goes where is written in
// src/data/photos.js (and in images/README.md, for reading).
//
//   npm run dev     serves the originals, and reloads when a file is added or removed
//   npm run build   makes light WebP copies at several widths, so a 5MB photo from a
//                   phone never reaches a visitor. The originals are not published.
import { createHash } from 'node:crypto';
import { createReadStream, existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import sharp from 'sharp';

const ID = 'virtual:photos';
const WIDTHS = [400, 800, 1200, 1800];
const TYPES = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };
const NUMBERED = /^(\d+)\.(png|jpe?g|webp)$/i;

export default function photos() {
  const dir = resolve('images');
  let build = false;

  /** { 1: '1.png', 2: '2.jpg', ... } */
  const scan = () => {
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    const found = {};
    for (const f of readdirSync(dir).sort()) {
      const m = f.match(NUMBERED);
      if (m && !found[+m[1]]) found[+m[1]] = f;
    }
    return found;
  };

  return {
    name: 'cheerup-photos',
    configResolved(c) { build = c.command === 'build'; },
    resolveId(id) { return id === ID ? `\0${ID}` : null; },

    async load(id, opts) {
      if (id !== `\0${ID}`) return null;
      const out = {};
      for (const [n, file] of Object.entries(scan())) {
        const path = join(dir, file);
        // a photo with its background removed stands on the page like the drawings do
        const clear = !(await sharp(path).stats()).isOpaque;
        if (!build) {
          out[n] = { clear, src: `/@photo/${file}?v=${Math.round(statSync(path).mtimeMs)}` };
          continue;
        }
        const bytes = readFileSync(path);
        const tag = createHash('sha256').update(bytes).digest('hex').slice(0, 8);
        // rotate() applies the phone's "this way up" flag before it is stripped
        const { data, info } = await sharp(bytes).rotate().toBuffer({ resolveWithObject: true });
        const widths = [...WIDTHS.filter((w) => w < info.width), Math.min(info.width, WIDTHS.at(-1))];
        const name = (w) => `images/${n}-${w}-${tag}.webp`;
        for (const w of new Set(widths)) {
          // the server build needs the same addresses but must not write the files twice
          if (opts?.ssr) continue;
          this.emitFile({ type: 'asset', fileName: name(w), source: await sharp(data).resize({ width: w }).webp({ quality: 80 }).toBuffer() });
        }
        out[n] = {
          clear,
          src: `/${name(widths.find((w) => w >= 800) || widths.at(-1))}`,
          srcSet: [...new Set(widths)].map((w) => `/${name(w)} ${w}w`).join(', '),
        };
      }
      return `export default ${JSON.stringify(out)};`;
    },

    configureServer(server) {
      server.middlewares.use('/@photo/', (req, res, next) => {
        const file = decodeURIComponent(req.url.slice(1).split('?')[0]);
        const path = join(dir, file);
        if (!NUMBERED.test(file) || !existsSync(path)) return next();
        res.setHeader('Content-Type', TYPES[extname(file).toLowerCase()]);
        res.setHeader('Cache-Control', 'no-cache');
        return createReadStream(path).pipe(res);
      });
      server.watcher.add(dir);
      const refresh = (path) => {
        if (!resolve(path).startsWith(dir)) return;
        const mod = server.moduleGraph.getModuleById(`\0${ID}`);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', refresh).on('unlink', refresh).on('change', refresh);
    },
  };
}
