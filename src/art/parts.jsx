// The shared pieces every gift is built from: the palette, the photo that gets printed,
// the words that get printed, and the light that falls on both.
//
// A gift is always "printed" with whatever the visitor has typed and whatever
// photo they have picked (see lib/gift.jsx). With no photo, the words are the whole
// design, set big. Nothing here ever pretends to be somebody's photo.

export const C = {
  white: '#FFFDFA', cream: '#FAF5EF', sand: '#F3DCCC', shade: '#E6CBB9',
  accent: '#DE8A57', brand: '#A8461E', dark: '#6E2B10', ink: '#3F1809',
};

// THE BRAND'S OWN FIVE COLOURS, for the examples on the Home page. `on` is what prints
// readably on it, `hi` and `lo` its lit and shaded sides, `dot` its small marks. A visitor
// picks from every colour there is: see tintOf().
export const TINTS = {
  white: { name: 'White', base: C.white, hi: C.white, lo: C.shade, on: C.brand, dot: C.shade },
  sand: { name: 'Sand', base: C.sand, hi: C.cream, lo: '#DDBBA5', on: C.brand, dot: '#D3A98F' },
  accent: { name: 'Peach', base: C.accent, hi: '#E9A57A', lo: '#C4703D', on: C.ink, dot: C.sand },
  brand: { name: 'Orange', base: C.brand, hi: C.accent, lo: C.dark, on: C.cream, dot: C.accent },
  ink: { name: 'Brown', base: C.ink, hi: C.dark, lo: '#2B0F05', on: C.sand, dot: C.brand },
};

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, t) => { const q = rgb(b); return `#${rgb(a).map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join('')}`; };
const light = (hex) => rgb(hex).map((v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const isHex = (v) => /^#[0-9a-f]{6}$/i.test(v);

/** A plain word for any colour, so the WhatsApp message says "dark green", not only a code. */
export function colourWord(hex) {
  const [r, g, b] = rgb(hex).map((v) => v / 255);
  const max = Math.max(r, g, b); const min = Math.min(r, g, b); const d = max - min; const l = (max + min) / 2;
  if (d < 0.07) return l > 0.93 ? 'white' : l > 0.7 ? 'light grey' : l > 0.32 ? 'grey' : l > 0.1 ? 'dark grey' : 'black';
  if (l < 0.07) return 'black';
  const h = (max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
  const s = d / (1 - Math.abs(2 * l - 1));
  if (h > 15 && h < 70 && (l > 0.9 || (l > 0.82 && s < 0.6))) return 'cream';
  if (h >= 12 && h < 48 && l < 0.4) return l < 0.2 ? 'dark brown' : 'brown';
  if ((h >= 325 || h < 12) && l > 0.68) return 'pink';
  const word = h < 12 ? 'red' : h < 42 ? 'orange' : h < 68 ? 'yellow' : h < 160 ? 'green' : h < 195 ? 'teal' : h < 250 ? 'blue' : h < 312 ? 'purple' : h < 345 ? 'pink' : 'red';
  return `${l > 0.72 ? 'light ' : l < 0.34 ? 'dark ' : ''}${word}`;
}

/** The paint for a picked colour: one of the five by its key, or any '#rrggbb'. Null for neither. */
export function tintOf(v) {
  if (TINTS[v]) return TINTS[v];
  if (!v || !isHex(v)) return null;
  const L = light(v) + 0.05;
  const on = (light(C.cream) + 0.05) / L > L / (light(C.ink) + 0.05) ? C.cream : C.ink;
  return { name: `${colourWord(v)} (${v})`, base: v, hi: mix(v, '#ffffff', 0.28), lo: mix(v, '#1a0a04', 0.26), on, dot: mix(v, on, 0.3) };
}

/** Would a gift in this colour vanish into a page of that tone? */
export function blends(tint, tone) {
  if (tint === tone) return true;
  if (!isHex(tint || '') || !C[tone]) return false;
  const q = rgb(C[tone]);
  return Math.hypot(...rgb(tint).map((x, i) => x - q[i])) < 34;
}

// Rough letter widths in Young Serif, as a share of the font size. Close enough to
// fit a line inside a mug without measuring it, so it also works in the pre-render.
function letter(ch) {
  if (/[\u0900-\u0903\u093a-\u094f\u0951-\u0957\u0962\u0963]/.test(ch)) return 0.12;   // Devanagari vowel signs
  if (/[\u0904-\u097f]/.test(ch)) return 0.66;
  if (/[iljtfr.,'’!|\s]/.test(ch)) return 0.36;
  if (/[mwMW@]/.test(ch)) return 0.95;
  if (/[A-Z]/.test(ch)) return 0.74;
  return 0.58;
}
const nameWidth = (s) => [...s].reduce((n, ch) => n + letter(ch), 0);

/**
 * Sets a few words the way a poster does: broken into the lines that fill the space best,
 * each line as wide as it can be. Gives back [{ t, size, dy }], dy being how far each
 * baseline is from the middle. Remembered, because the same words are set on every gift.
 */
const known = new Map();
function lockup(text, w, h, max) {
  const key = `${text}|${w}|${h}|${max}`;
  if (known.has(key)) return known.get(key);
  const ws = text.trim().split(/\s+/).slice(0, 8);
  const n = ws.length;
  let best = null;
  for (let cut = 0; cut < 1 << (n - 1); cut += 1) {
    const rows = [[ws[0]]];
    for (let i = 1; i < n; i += 1) { if (cut & (1 << (i - 1))) rows.push([ws[i]]); else rows[rows.length - 1].push(ws[i]); }
    if (rows.length > 4) continue;
    const t = rows.map((r) => r.join(' '));
    const fits = t.map((l) => Math.min(max, w / Math.max(0.8, nameWidth(l))));
    const least = Math.min(...fits);
    const sizes = fits.map((s) => Math.min(s, least * 1.6));
    const k = Math.min(1, h / (sizes.reduce((a, b) => a + b, 0) * 0.98));
    // it would rather break after a comma or a full stop: "But first, / chai"
    const score = (least * k + 0.16 * Math.max(...sizes) * k) * (t.slice(0, -1).some((l) => /[,.?!]$/.test(l)) ? 1.3 : 1);
    if (!best || score > best.score * 1.04) best = { t, sizes: sizes.map((s) => s * k), score };
  }
  let y = best.sizes.reduce((a, b) => a + b, 0) * -0.49;
  const lines = best.t.map((t, i) => { const size = best.sizes[i]; const dy = y + size * 0.76; y += size * 0.98; return { t, size, dy }; });
  if (known.size > 600) known.clear();
  known.set(key, lines);
  return lines;
}

/**
 * The words, printed in a box: x, y is its middle, w and h its size, max the biggest a
 * letter may be.
 *   bend   how much the lines curve round a mug (needs k)
 */
export function Say({ children, x, y, w, h, max, fill = C.ink, bend = 0, k }) {
  return (
    <g className="print" fill={fill} textAnchor="middle">
      {lockup(children, w, h, max).map((l, i) => {
        const base = y + l.dy;
        if (!bend) return <text key={i} x={x} y={base.toFixed(1)} fontSize={l.size.toFixed(1)}>{l.t}</text>;
        const r = nameWidth(l.t) * l.size * 0.62 + 12;
        const b = (bend * r) / 47;
        return (
          <g key={i}>
            <path id={`${k}w${i}`} d={`M${(x - r).toFixed(1)} ${(base - b).toFixed(1)}Q${x} ${(base + b).toFixed(1)} ${(x + r).toFixed(1)} ${(base - b).toFixed(1)}`} fill="none" />
            <text fontSize={l.size.toFixed(1)}><textPath href={`#${k}w${i}`} startOffset="50%">{l.t}</textPath></text>
          </g>
        );
      })}
    </g>
  );
}

/**
 * The photo, printed. `at` is what photoBox() in zones.js gives, `turn` how far it is turned.
 *   clip   the id of the shape it is cut to
 *   dip    how much its top and bottom edges curve, on a mug
 */
export function Pic({ photo, at, turn = 0, clip, dip = 0, k }) {
  const { x, y, w, h, cx, cy } = at;
  const d = dip * Math.min(1, w / 120) * Math.abs(Math.cos((turn * Math.PI) / 180));
  return (
    <g clipPath={clip ? `url(#${clip})` : undefined}>
      {dip > 0 && <clipPath id={`${k}b`}><path d={`M${x} ${y}Q${cx} ${y + d * 2} ${x + w} ${y}V${y + h - d}Q${cx} ${y + h + d} ${x} ${y + h - d}Z`} /></clipPath>}
      <g transform={turn ? `rotate(${turn.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})` : undefined}>
        <image href={photo.src} x={x} y={y} width={w} height={h} preserveAspectRatio="none" clipPath={dip > 0 ? `url(#${k}b)` : undefined} />
      </g>
    </g>
  );
}

/** The soft contact shadow under anything that stands on a surface. */
export const Ground = ({ cx = 200, cy = 346, rx = 120 }) => (
  <g fill={C.ink}>
    <ellipse cx={cx} cy={cy + 3} rx={rx * 1.12} ry="11" opacity=".07" /><ellipse cx={cx} cy={cy + 1} rx={rx} ry="8" opacity=".1" /><ellipse cx={cx} cy={cy} rx={rx * 0.86} ry="5" opacity=".16" />
  </g>
);

/**
 * A blank thing with something printed on it. The print goes down first and the photo of the
 * blank is multiplied over it, so its folds, shine and shadows fall across the print the
 * way they do on the real one. `src` is a white object on nothing (see src/real/).
 *   paint     what colour the object itself is. Left out, it stays white
 *   over      a second coloured part, laid under the light too (the inside of a mug)
 *   stretch   let the picture change its proportions
 */
export function Printed({ src, x, y, w, h, k, paint, over, stretch, children }) {
  const box = { x, y, width: w, height: h, preserveAspectRatio: stretch ? 'none' : 'xMidYMid meet' };
  return (
    <g style={{ isolation: 'isolate' }}>
      {paint && (
        <>
          <mask id={`${k}z`} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h} style={{ maskType: 'alpha' }}><image href={src} {...box} /></mask>
          <rect x={x} y={y} width={w} height={h} fill={paint.base} mask={`url(#${k}z)`} />
        </>
      )}
      {over}
      {children}
      <image href={src} {...box} style={{ mixBlendMode: 'multiply' }} />
    </g>
  );
}

// Outlines in a 100x100 box, used by magnets, pillows and keychains.
export const HEART = 'M50 90C20 68 5 51 5 32 5 18 16 8 29 8c9 0 17 5 21 13C54 13 62 8 71 8c13 0 24 10 24 24 0 19-15 36-45 58Z';
