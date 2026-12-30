// EVERY PHOTO SPACE ON THE SITE, BY NUMBER.
//
// To add one: save the photo in the  images/  folder (at the top of the project,
// beside package.json) under its number:  images/1.png,  images/2.png, ...
// .png, .jpg, .jpeg and .webp all work. That is all. It appears by itself, and
// `npm run build` makes the small fast copies.
//
// While you run  npm run dev  every empty space shows its number and name on the
// page itself, and the "Photos" button at the bottom left lists them all.
// Visitors never see the numbers: on the live site an empty space shows the
// gift printed with the words they typed, or nothing at all.
//
//   name    what the photo is of (this is the name written on the space)
//   page    where to see it
//   shape   the shape of the space. Any photo works; it is cropped to fit from the centre.
//   alt     what a blind visitor hears. Make it match the photo once you add it.
//
// Photos 1 to 28 are tied to a gift by the  photo:  number in data/products.js. They are
// pinned, small, beside the printed gift on that gift's own page.

const gift = (name, page, alt) => ({ name, page: `/gifts/${page}/`, shape: 'portrait, 4:5', alt });

export const PHOTOS = {
  // ── Everyday things ──────────────────────────────────────────────────────────
  1: gift('Classic mug', 'mugs', 'White mug with the Cheer Up smile printed in brown'),
  2: gift('Colour-inside mug', 'mugs', 'White mug with an orange inside, printed with the Cheer Up smile'),
  3: gift('Heart holder mug', 'mugs', 'Mug with a heart-shaped handle, printed with a photo'),
  4: gift('Tea mug', 'mugs', 'Small tea mug printed with a photo'),
  5: gift('Magic mug', 'mugs', 'Black magic mug full of hot coffee, with the Cheer Up smile showing through'),
  6: gift('Heart magnet', 'fridge-magnets', 'Heart-shaped photo magnet on a fridge'),
  7: gift('Square magnet', 'fridge-magnets', 'Square photo magnet on a fridge'),
  8: gift('Round magnet', 'fridge-magnets', 'Round photo magnet on a fridge'),
  9: gift('Soft phone case', 'phone-cases', 'Glossy cream phone case printed with the Cheer Up smile, held in a hand'),
  10: gift('Hard phone case', 'phone-cases', 'Matte dark phone case printed with the Cheer Up smile, held in a hand'),
  11: gift('Heart keychain', 'keychains', 'Heart-shaped keychain printed with the Cheer Up smile, held in a hand'),
  12: gift('Violin keychain', 'keychains', 'Violin-shaped keychain with a name'),
  13: gift('Square keychain', 'keychains', 'Square photo keychain'),
  14: gift('Round keychain', 'keychains', 'Round photo keychain'),
  // ── Photos and frames ────────────────────────────────────────────────────────
  15: gift('Photo frame', 'photo-frames', 'Framed photo on a wall'),
  16: gift('Mini Snaps (small Polaroids)', 'polaroids', 'Small orange Polaroid with the Cheer Up smile, held in a hand'),
  17: gift('Big Snaps (large Polaroids)', 'polaroids', 'Large Polaroid print with the Cheer Up smile'),
  18: gift('One-sided calendar', 'calendars', 'Desk calendar with a photo for the month'),
  19: gift('Two-sided calendar', 'calendars', 'Desk calendar printed on both sides'),
  20: gift('Glass photo frame', 'glass-frames', 'Glass photo frame with flowers and the Cheer Up smile, held in a hand'),
  21: gift('Magic mirror', 'magic-mirror', 'Round mirror lit up to show a photo'),
  // ── Pillows and clothes ──────────────────────────────────────────────────────
  22: gift('Heart pillow', 'pillows', 'Heart-shaped pillow printed with a photo'),
  23: gift('Square pillow', 'pillows', 'Square pillow printed with a photo'),
  24: gift('T-shirt', 'clothing', 'White T-shirt on a hanger with the Cheer Up smile on the chest'),
  25: gift('Hoodie', 'clothing', 'Hoodie printed with a name'),
  26: gift('Polo T-shirt', 'clothing', 'Polo T-shirt with a small name on the chest'),
  // ── Gifts that tell a story ──────────────────────────────────────────────────
  27: gift('Cube box', 'cube-box', 'Open cube box with photos inside'),
  28: gift('Personal magazine', 'magazines', 'Magazine with one person on the cover'),

  // ── Not gifts: you, and the moment ───────────────────────────────────────────
  29: { name: 'Deevan (your portrait)', page: '/my-story/', shape: 'portrait, 4:5', alt: 'Deevan, in a pink shirt' },
  30: { name: 'Someone opening their gift', page: '/', shape: 'wide, 16:9', alt: 'Someone opening a personalised gift' },
  31: { name: 'Checking a gift by hand', page: '/how-it-works/', shape: 'wide, 4:3', alt: 'A finished gift being checked by hand' },
  32: { name: 'Handing it over at the door', page: '/how-it-works/', shape: 'wide, 4:3', alt: 'A gift being handed over at the door' },

  // ── Delivered gifts, for Reviews and the row of prints on Home. Ask the customer first. ──
  // This row stays hidden from visitors until at least one of these is added.
  33: { name: 'Delivered gift 1', page: '/reviews/', shape: 'portrait, 4:5', alt: 'A delivered Cheer Up gift' },
  34: { name: 'Delivered gift 2', page: '/reviews/', shape: 'portrait, 4:5', alt: 'A delivered Cheer Up gift' },
  35: { name: 'Delivered gift 3', page: '/reviews/', shape: 'portrait, 4:5', alt: 'A delivered Cheer Up gift' },
  36: { name: 'Delivered gift 4', page: '/reviews/', shape: 'portrait, 4:5', alt: 'A delivered Cheer Up gift' },
};
