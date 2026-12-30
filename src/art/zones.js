// WHERE THINGS GO ON EACH GIFT, and how big they may be. No drawing here, only sums, so the
// gift itself (gifts.jsx) and the handles that move the photo (components/Adjust.jsx) agree.
//
// Every gift is a 400x400 box, and every place is [x, y, width, height] in it:
//   photo   where the photo goes when there are words too
//   solo    where it goes when there are none (left out: the same place)
//   text    where the words go when there is a photo
//   words   where the words go when there is no photo: big, like a poster
//   fill    the photo fills its place, like a frame's window. Without it the whole photo
//           is printed, nothing cropped, and can be put anywhere inside `area`
//   area    how far the ink reaches
//   max     the biggest a letter may be, in `words` and in `text`
//   rot     how far the printed part is tilted, and around which point
//   map     [x, y, scale] when the part is drawn in a corner of its own
// A gift with no `photo` only takes words.
const GLOSS = { fill: true, photo: [108, 108, 184, 128], solo: [108, 108, 184, 184], max: [60, 34] };
const MAG = [54, -14, 0.88];
const KEY = [0, 47, 1];
const print = (x, y, w, rot) => {   // a Polaroid at x, y, that wide: see Print in gifts.jsx
  const h = w * 1.408;
  const win = [x + w * 0.066, y + h * 0.046, w * 0.868, h * 0.775];
  return { fill: true, photo: win, text: [x + w * 0.08, y + h * 0.838, w * 0.84, h * 0.14], words: [win[0] + w * 0.05, win[1] + h * 0.05, win[2] - w * 0.1, win[3] - h * 0.1], max: [w * 0.33, w * 0.15], rot: [rot, x + w / 2, y + h / 2] };
};

const ZONES = {
  mugs: { photo: [165, 138, 136, 116], text: [165, 260, 136, 52], solo: [161, 138, 144, 172], words: [162, 142, 142, 162], area: [154, 124, 158, 200], max: [72, 44] },
  'mugs/magic': { photo: [178, 164, 118, 86], text: [178, 256, 118, 42], solo: [178, 166, 118, 130], words: [178, 172, 118, 118], area: [170, 158, 134, 142], max: [56, 36] },
  'mugs/tea': { photo: [177, 194, 124, 86], text: [177, 283, 124, 38], solo: [175, 194, 128, 126], words: [173, 198, 132, 118], area: [166, 184, 146, 140], max: [54, 32] },
  frames: { fill: true, photo: [122, 106, 156, 172], text: [125, 285, 150, 38], words: [134, 120, 132, 144], max: [64, 28] },
  polaroids: print(129, 118, 142, -2),
  'polaroids/big': print(96, 54, 196, -5),
  magnets: { ...GLOSS, map: MAG, text: [127, 241, 146, 42], words: [126, 130, 148, 140] },
  'magnets/heart': { ...GLOSS, map: MAG, photo: [108, 108, 184, 108], text: [148, 212, 104, 28], words: [128, 134, 144, 82], max: [46, 26] },
  'magnets/circle': { ...GLOSS, map: MAG, text: [144, 241, 112, 34], words: [132, 140, 136, 120] },
  'keychains/square': { ...GLOSS, map: KEY, text: [127, 241, 146, 42], words: [126, 130, 148, 140] },
  'keychains/circle': { ...GLOSS, map: KEY, text: [144, 241, 112, 34], words: [132, 140, 136, 120] },
  'keychains/heart': { fill: true, photo: [96, 146, 208, 122], solo: [96, 146, 208, 200], text: [150, 267, 100, 38], words: [120, 182, 160, 92], max: [54, 34] },
  'keychains/violin': { words: [155, 300, 90, 26], max: [23, 23] },
  glass: { fill: true, photo: [152, 98, 96, 112], solo: [150, 88, 100, 156], text: [148, 217, 104, 42], words: [147, 98, 106, 150], max: [46, 27] },
  mirror: { fill: true, photo: [74, 50, 252, 252], text: [134, 234, 132, 46], words: [104, 100, 192, 152], max: [68, 36] },
  cases: { fill: true, photo: [120, 20, 160, 330], text: [133, 290, 130, 50], words: [131, 150, 136, 176], max: [64, 36] },
  'cases/hard': { photo: [140, 126, 118, 126], text: [138, 264, 122, 60], solo: [136, 124, 126, 196], area: [126, 112, 146, 232], words: [102, 178, 196, 104], max: [84, 40] },
  'pillows/square': { photo: [102, 90, 196, 166], text: [108, 262, 184, 52], solo: [90, 82, 220, 234], area: [80, 74, 240, 258], words: [98, 108, 204, 192], max: [92, 42] },
  'pillows/heart': { fill: true, photo: [50, 50, 300, 184], solo: [50, 50, 300, 276], text: [141, 233, 118, 44], words: [100, 108, 200, 122], max: [70, 42] },
  calendars: { fill: true, photo: [98, 84, 204, 118], text: [108, 209, 184, 32], words: [108, 94, 184, 98], max: [58, 28] },
  cube: { fill: true, ...pick(print(152, 108, 98, -1)), text: [84, 212, 116, 90], words: [84, 212, 116, 90], max: [38, 38] },
  magazines: { fill: true, photo: [92, 38, 216, 302], text: [110, 46, 184, 76], words: [110, 46, 184, 76], max: [74, 74] },
  clothing: { photo: [147, 120, 104, 108], text: [134, 236, 130, 54], solo: [139, 116, 120, 156], area: [128, 98, 144, 216], words: [135, 122, 128, 134], max: [60, 40] },
  'clothing/hoodie': { photo: [164, 156, 72, 56], text: [140, 214, 120, 22], solo: [150, 154, 100, 82], area: [122, 148, 156, 92], words: [135, 166, 130, 72], max: [44, 24] },
  'clothing/polo': { words: [217, 141, 52, 32], max: [24, 24] },
};
function pick({ photo, rot }) { return { photo, rot }; }

export const zoneOf = (cat, opt) => ZONES[`${cat}/${opt}`] || ZONES[cat] || ZONES.mugs;
export const takesPhoto = (cat, opt) => Boolean(zoneOf(cat, opt).photo);

const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

/**
 * How the visitor has put their photo: s its size (1 is how I would print it), x and y how
 * far it was moved, as a share of its place, and t how many degrees it was turned. Shares,
 * not pixels, so the same choice makes sense on a mug and on a pillow.
 */
export const PLACE = { s: 1, x: 0, y: 0, t: 0 };
export const SIZE = [0.35, 4];
export const tidyPlace = ({ s, x, y, t }) => ({ s: clamp(s, ...SIZE), x: clamp(x, -1, 1), y: clamp(y, -1, 1), t: ((((t + 180) % 360) + 360) % 360) - 180 });
export const isMoved = (p) => p.s !== 1 || p.x !== 0 || p.y !== 0 || p.t !== 0;

/** Where the photo lands: { x, y, w, h, cx, cy, box }. `words` is whether it shares the space. */
export function photoBox(z, photo, place, words) {
  const box = (!words && z.solo) || z.photo;
  const lim = z.area || box;
  const { s, x, y } = place;
  const h = (z.fill ? Math.max(box[2] / photo.r, box[3]) : Math.min(box[2] / photo.r, box[3])) * s;
  const w = h * photo.r;
  const cx = clamp(box[0] + box[2] * (0.5 + x), lim[0], lim[0] + lim[2]);
  const cy = clamp(box[1] + box[3] * (0.5 + y), lim[1], lim[1] + lim[3]);
  return { x: cx - w / 2, y: cy - h / 2, w, h, cx, cy, box };
}

/** The same, as the part of the gift a finger can take hold of, in the gift's own 400x400. */
export function gripOf(z, photo, place, words) {
  const p = photoBox(z, photo, place, words);
  // the window it shows through, or as much of the photo as the ink reaches
  const lim = z.area || p.box;
  const [l, t] = z.fill ? p.box : [Math.max(p.x, lim[0]), Math.max(p.y, lim[1])];
  const [r, b] = z.fill ? [l + p.box[2], t + p.box[3]] : [Math.min(p.x + p.w, lim[0] + lim[2]), Math.min(p.y + p.h, lim[1] + lim[3])];
  let [cx, cy, w, h] = [(l + r) / 2, (t + b) / 2, r - l, b - t];
  const [mx, my, mk] = z.map || [0, 0, 1];
  [cx, cy, w, h] = [mx + cx * mk, my + cy * mk, w * mk, h * mk];
  const [rot, px, py] = z.rot || [0, 0, 0];
  const a = (rot * Math.PI) / 180;
  return {
    cx: px + (cx - px) * Math.cos(a) - (cy - py) * Math.sin(a),
    cy: py + (cx - px) * Math.sin(a) + (cy - py) * Math.cos(a),
    w, h, turn: rot + (z.fill ? 0 : place.t), rot, scale: mk, box: p.box,
  };
}

/** What they did to the photo, in plain words, for the WhatsApp message. '' if nothing. */
export function placeWords({ s, x, y, t }) {
  const did = [
    s > 1.1 && 'made it bigger', s < 0.92 && 'made it smaller',
    (Math.abs(x) > 0.06 || Math.abs(y) > 0.06) && `moved it ${[y < -0.06 && 'up', y > 0.06 && 'down', x < -0.06 && 'left', x > 0.06 && 'right'].filter(Boolean).join(' and ')}`,
    Math.abs(t) > 3 && `turned it ${Math.abs(Math.round(t))} degrees ${t > 0 ? 'to the right' : 'to the left'}`,
  ].filter(Boolean);
  return did.length > 1 ? `${did.slice(0, -1).join(', ')} and ${did[did.length - 1]}` : did.join('');
}
