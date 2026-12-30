import { price } from '../lib/money';
import { SITE } from './site';

// THE CATALOGUE. Thirteen kinds of gift, in the order the owner listed them.
//
// ─── PHOTOS ──────────────────────────────────────────────────────────────────
// Each option has a `photo` number. Save the picture as  images/<number>.png  (or
// .jpg) and it is pinned beside the gift on its own page. The list of numbers is in
// data/photos.js and images/README.md. The big picture is always the gift printed with
// the visitor's own words (src/art/gifts.jsx).
// ──────────────────────────────────────────────────────────────────────────────
//
// Shape of one category:
//   id       anchor on the Gifts page (/gifts#mugs) and the key everything links by
//   name     what the visitor reads
//   group    which shelf it sits on, on the Gifts page (see GROUPS below)
//   tags     other words people search for it by ("cup", "cushion"). Used
//            only by the search box on the Gifts page, never shown.
//   time     when in the recipient's day this gift turns up, for the strip on the
//            Home page, and `moment`, what is happening then
//   tone     the colour behind it: sand, cream, accent, brand, dark or ink
//   line     one plain sentence, the way you would say it to a friend. No slogans.
//   with     two gifts that go well with it, and why: [category id, a few words]
//   pick     the word for what the visitor is choosing: 'Style', 'Shape', 'Size'
//   control  'chips' (default) or 'slider' (Photo frames only: ten sizes is a
//            range, not a row of buttons)
//   options  what can be ordered. Each one:
//     id     short key
//     n      the name on the card and in the WhatsApp message
//     d      one line about this option
//     say    the words printed on it until the visitor types their own. Short: 15 letters or so
//     photo  its number in the images/ folder (see data/photos.js)
//     price  rupees as a plain number, or null. null shows "Price on request";
//            it is never guessed. lib/money.js adds the ₹. None of them show while
//            `showPrices` in data/site.js is false.
//     unit   optional, for anything not sold one at a time ('per print')
//     from   optional, true when `price` is the lowest of a range ("From ₹649")
//
// OWNER TO SUPPLY: every  price: null  below.

// The shelves on the Gifts page, in order. Every category names one in `group`.
// `tone` is the colour of the wall behind the shelf.
export const GROUPS = [
  { id: 'everyday', tone: 'sand', name: 'Everyday things they’ll use', line: 'Mugs, keys, phones and the fridge door.' },
  { id: 'photos', tone: 'brand', name: 'Photos & frames', line: 'For photos that have been stuck on your phone.' },
  { id: 'soft', tone: 'accent', name: 'Pillows and clothes', line: 'Printed on the front with whatever you like.' },
  { id: 'stories', tone: 'dark', name: 'Gifts that tell a story', line: 'For when you have a lot to say.' },
];

export const CATS = [
  {
    id: 'mugs',
    time: '7:10 am', moment: 'The first chai of the day', tone: 'sand',
    group: 'everyday',
    tags: 'cup coffee tea chai heart magic colour color',
    name: 'Mugs',
    line: 'They’ll read it every morning, half asleep.',
    pick: 'Style',
    with: [['polaroids', 'Slip a few inside the mug'], ['keychains', 'Hang one on the handle']],
    options: [
      { id: 'classic', n: 'Classic mug', price: 269, photo: 1,   // images/1.png = Classic mug
        say: 'But first, chai',
        d: 'Plain white ceramic, with whatever you want printed on it.' },
      { id: 'colour', n: 'Colour-inside mug', price: 329, photo: 2,   // images/2.png = Colour-inside mug
        say: 'Monday? No.',
        d: 'White on the outside, coloured on the inside.' },
      // Added by the owner in CHEERUP-EXPLAINED.md: the handle is a heart.
      { id: 'heart', n: 'Heart holder mug', price: 559, photo: 3,   // images/3.png = Heart holder mug
        say: 'Drink some water',
        d: 'The handle is shaped like a heart. A bit cheesy, in a good way.' },
      { id: 'tea', n: 'Tea mug', price: null, photo: 4,   // images/4.png = Tea mug
        say: 'Chai ho jaaye?',
        d: 'A smaller cup, the right size for chai.' },
      { id: 'magic', n: 'Magic mug', price: 539, photo: 5,   // images/5.png = Magic mug
        say: 'Goa, again?',
        d: 'Black when it’s empty. Pour in something hot and your design shows up.' },
    ],
  },
  {
    id: 'frames',
    time: '7:00 pm', moment: 'Everyone’s home', tone: 'brand',
    group: 'photos',
    tags: 'photo frame wall picture inch inches size',
    name: 'Photo frames',
    line: 'Ten sizes, from the desk to the whole wall.',
    pick: 'Size',
    with: [['polaroids', 'For the photos that didn’t fit'], ['calendars', 'One for the wall, one for the desk']],
    control: 'slider',
    // One option per size, 4 in to 32 in. The line under the slider changes with
    // the size band, so moving it tells you where the frame would live.
    options: [4, 6, 8, 10, 12, 16, 20, 24, 28, 32].map((s) => ({
      id: String(s),
      n: `${s} in photo frame`,
      size: s,
      price: null,
      photo: 15,   // images/15.png = Photo frame (one photo for every size)
      say: 'The loud ones',
      d: s <= 8 ? 'Small enough for a desk.'
        : s <= 16 ? 'A good size for a shelf or a side table.'
          : 'Big enough to hang over the sofa.',
    })),
  },
  {
    id: 'polaroids',
    time: '8:15 pm', moment: 'Old stories after dinner', tone: 'dark',
    group: 'photos',
    tags: 'photo prints instax pictures snaps mini',
    name: 'Polaroids',
    line: 'Photos off your phone, printed so they can hold them.',
    pick: 'Size',
    with: [['magnets', 'To stick them on the fridge'], ['cube', 'To put them all in']],
    options: [
      // OWNER TO CONFIRM: priced per print. If these are sold in packs, change
      // `unit` to 'per pack of 10' (or whatever it is) and set the pack price.
      { id: 'small', n: 'Mini Snaps', price: 35, unit: 'per print', photo: 16,   // images/16.png = Mini Snaps
        say: 'That night',
        d: 'Pocket size. They fit in a wallet or a card.' },
      { id: 'big', n: 'Big Snaps', price: 45, unit: 'per print', photo: 17,   // images/17.png = Big Snaps
        say: 'We made it',
        d: 'Big enough to stick on a wall or a fridge.' },
    ],
  },
  {
    id: 'magnets',
    time: '12:40 pm', moment: 'Looking for something in the fridge', tone: 'accent',
    group: 'everyday',
    tags: 'fridge magnet photo',
    name: 'Fridge magnets',
    line: 'They’ll see it every time they’re hungry.',
    pick: 'Shape',
    with: [['polaroids', 'So the magnets have a job'], ['mugs', 'For the same kitchen']],
    options: [
      { id: 'heart', n: 'Heart magnet', price: null, photo: 6,   // images/6.png = Heart magnet
        say: 'Khana khaya?',
        d: 'For someone you’d actually send a heart to.' },
      { id: 'square', n: 'Square magnet', price: null, photo: 7,   // images/7.png = Square magnet
        say: 'Buy milk',
        d: 'Fits the whole photo, corners and all.' },
      { id: 'circle', n: 'Round magnet', price: null, photo: 8,   // images/8.png = Round magnet
        say: 'Call home',
        d: 'Works best with a close-up of one face.' },
    ],
  },
  {
    id: 'cases',
    time: '2:15 pm', moment: 'Checking the phone, again', tone: 'accent',
    group: 'everyday',
    tags: 'mobile cover phone back case iphone android',
    name: 'Phone cases',
    line: 'Your photo or your words on the back of their phone.',
    pick: 'Finish',
    with: [['keychains', 'Phone and keys, both sorted'], ['clothing', 'The same words on both']],
    options: [
      { id: 'soft', n: 'Soft case', price: 369, photo: 9,   // images/9.png = Soft case
        say: 'Call me back',
        d: 'Glossy, and the photo goes right to the edges.' },
      { id: 'hard', n: 'Hard case', price: 329, photo: 10,   // images/10.png = Hard case
        say: 'Not now',
        d: 'Matte. Looks best with a few words or a name.' },
    ],
  },
  {
    id: 'pillows',
    time: '11:30 pm', moment: 'Finally asleep', tone: 'ink',
    group: 'soft',
    tags: 'cushion pillow soft heart',
    name: 'Pillows',
    line: 'For the sofa, or for whoever is far from home.',
    pick: 'Shape',
    with: [['mugs', 'For the morning after the nap'], ['frames', 'The same photo, on the wall']],
    options: [
      { id: 'heart', n: 'Heart pillow', price: null, photo: 22,   // images/22.png = Heart pillow
        say: 'Five more mins',
        d: 'For a partner, or an anniversary you nearly forgot.' },
      { id: 'square', n: 'Square pillow', price: null, photo: 23,   // images/23.png = Square pillow
        say: 'Nap champion',
        d: 'A normal sofa cushion, except it has your photo on it.' },
    ],
  },
  {
    id: 'calendars',
    time: '9:45 am', moment: 'Checking the date at their desk', tone: 'sand',
    group: 'photos',
    tags: 'calendar desk wall new year month',
    name: 'Calendars',
    line: 'Your photos, with the dates underneath.',
    pick: 'Style',
    with: [['mugs', 'For the same desk'], ['frames', 'For their favourite month']],
    options: [
      { id: 'one', n: 'One-sided calendar', price: null, photo: 18,   // images/18.png = One-sided calendar
        say: 'Kal pakka',
        d: 'A photo for every month, to stand on a desk.' },
      { id: 'two', n: 'Two-sided calendar', price: null, photo: 19,   // images/19.png = Two-sided calendar
        say: 'Not a Monday',
        d: 'Printed on both sides, so you can fit twice the photos.' },
    ],
  },
  {
    id: 'keychains',
    time: '8:30 am', moment: 'Locking the door behind them', tone: 'cream',
    group: 'everyday',
    tags: 'keychain keyring keys violin music',
    name: 'Keychains',
    line: 'It goes on their keys and stays there for years.',
    pick: 'Shape',
    with: [['cases', 'Keys and phone, both sorted'], ['mugs', 'Put it inside the mug']],
    options: [
      { id: 'heart', n: 'Heart keychain', price: 159, photo: 11,   // images/11.png = Heart keychain
        say: 'Drive slow',
        d: 'Heart-shaped, with your photo or a few words on it.' },
      { id: 'violin', n: 'Violin keychain', price: null, photo: 12,   // images/12.png = Violin keychain
        say: 'Encore!',
        d: 'For someone who plays, or keeps saying they’ll learn.' },
      { id: 'square', n: 'Square keychain', price: null, photo: 13,   // images/13.png = Square keychain
        say: 'Home safe?',
        d: 'Square, so most photos fit without much cropping.' },
      { id: 'circle', n: 'Round keychain', price: null, photo: 14,   // images/14.png = Round keychain
        say: 'Not lost',
        d: 'Round. Good for one face or two words.' },
    ],
  },
  {
    id: 'glass',
    time: '11:20 am', moment: 'The sun comes in on the shelf', tone: 'cream',
    group: 'photos',
    tags: 'glass acrylic photo frame stand',
    name: 'Glass frames',
    line: 'A photo on glass. Put it near a window.',
    pick: 'Style',
    with: [['polaroids', 'To stand around it'], ['pillows', 'One shiny, one soft']],
    options: [
      { id: 'standing', n: 'Glass photo frame', price: null, photo: 20,   // images/20.png = Glass photo frame
        say: 'Day one',
        d: 'Stands up by itself on a desk or a shelf.' },
    ],
  },
  {
    id: 'mirror',
    time: '10:20 pm', moment: 'Switching off the lights', tone: 'ink',
    group: 'photos',
    tags: 'mirror light lamp led glow',
    name: 'Magic mirror',
    line: 'It’s a mirror until you switch it on. Then it’s your photo.',
    pick: 'Style',
    with: [['pillows', 'For the same bedroom'], ['cube', 'With the note inside']],
    options: [
      { id: 'standing', n: 'Magic mirror', price: null, photo: 21,   // images/21.png = Magic mirror
        say: 'Hello, you',
        d: 'With the light off nobody can tell. Switch it on and the photo shows through.' },
    ],
  },
  {
    id: 'cube',
    time: '9:00 pm', moment: 'Cake is done, time for presents', tone: 'dark',
    group: 'stories',
    tags: 'box hamper surprise cube',
    name: 'Cube box',
    line: 'A box with your photos inside.',
    pick: 'Style',
    with: [['polaroids', 'To fill it up'], ['mugs', 'A mug makes it heavier to guess']],
    options: [
      { id: 'box', n: 'Cube box', price: null, photo: 27,   // images/27.png = Cube box
        say: 'Open it!',
        d: 'It opens up to show the photos and a note from you.' },
    ],
  },
  {
    id: 'magazines',
    time: '3:45 pm', moment: 'Nothing to do till five', tone: 'accent',
    group: 'stories',
    tags: 'magazine book album cover story',
    name: 'Magazines',
    line: 'A whole magazine about one person, with them on the cover.',
    pick: 'Style',
    with: [['polaroids', 'The photos that didn’t make it in'], ['frames', 'Frame the cover']],
    options: [
      { id: 'issue', n: 'Personal magazine', price: null, photo: 28,   // images/28.png = Personal magazine
        say: 'Legend',
        d: 'Their photos and stories inside, and their name across the top.' },
    ],
  },
  {
    id: 'clothing',
    time: '5:30 pm', moment: 'Out for a walk', tone: 'brand',
    group: 'soft',
    tags: 'tshirt t shirt tee hoodie sweatshirt polo wear clothes',
    name: 'Clothing',
    line: 'T-shirts, hoodies and polos with your photo or words on them.',
    pick: 'Style',
    with: [['cases', 'The same words on both'], ['mugs', 'For when it’s in the wash']],
    options: [
      // From ₹649 (words tee) to ₹679 (photo tee), per the owner's prices, so
      // the card says "From ₹649" rather than claiming one fixed price.
      { id: 'tee', n: 'T-shirt', price: 649, from: true, photo: 24,   // images/24.png = T-shirt
        say: 'Late, as usual',
        d: 'Cotton. Put a photo on it, or a joke only they’ll get.' },
      { id: 'hoodie', n: 'Hoodie', price: null, photo: 25,   // images/25.png = Hoodie
        say: 'Always cold',
        d: 'The warm one, with your print across the chest.' },
      { id: 'polo', n: 'Polo T-shirt', price: null, photo: 26,   // images/26.png = Polo T-shirt
        say: 'Coach',
        d: 'Just a name or a word, stitched small on the chest.' },
    ],
  },
];

/**
 * The catalogue in shelf order: every place that numbers the gifts (the Home
 * shelf, the Gifts index, a gift's own page) counts in this order, so "No. 05"
 * is the same gift everywhere.
 */
export const SHELF_ORDER = GROUPS.flatMap((g) => CATS.filter((c) => c.group === g.id));
export const catNo = (c) => String(SHELF_ORDER.indexOf(c) + 1).padStart(2, '0');

/** A category's own page: catPath(cat) -> '/gifts/photo-frames'. Change a name and its URL changes too. */
export const catPath = (c) => `/gifts/${c.name.toLowerCase().replace(/\s+/g, '-')}`;

/** The words a style is shown with until the visitor types their own: sayOf('mugs', 'tea'). */
export const sayOf = (id, opt) => { const c = findCat(id) || CATS[0]; return (c.options.find((o) => o.id === opt) || c.options[0]).say; };

/** A category by id: findCat('mugs'). */
export const findCat = (id) => CATS.find((c) => c.id === id);

/** A category by its display name: findCatByName('Mugs'). Used by people.js ideas. */
export const findCatByName = (name) => CATS.find((c) => c.name === name);

/** Every gift in the order it turns up in a day: the strip on the Home page. */
const minutes = ({ time }) => {
  const [, h, m, half] = time.match(/(\d+):(\d+) (am|pm)/);
  return (h % 12) * 60 + Number(m) + (half === 'pm' ? 720 : 0);
};
export const DAY = [...CATS].sort((a, b) => minutes(a) - minutes(b));

/** One option inside a category: findOption('mugs', 'magic'). */
export const findOption = (catId, optId) => {
  const c = findCat(catId);
  return c && c.options.find((o) => o.id === optId);
};

/** The lowest known price in a category, or null if none is set yet. */
export const fromPrice = (cat) => {
  const known = cat.options.map((o) => o.price).filter((p) => p != null);
  return known.length ? Math.min(...known) : null;
};

/** The lowest known price anywhere in the catalogue (the "From ₹35" line). */
export const lowestPrice = () => Math.min(...CATS.map(fromPrice).filter((p) => p != null));

/**
 * The small line that goes with a kind of gift: "from ₹269", or "price on request".
 * While prices are off it says how many there are to choose from: "5 styles", "3 shapes".
 */
export const smallLine = (cat) => {
  if (SITE.showPrices) {
    const from = fromPrice(cat);
    return from != null ? `from ${price(from)}` : 'price on request';
  }
  const n = cat.options.length;
  const word = cat.pick.toLowerCase();
  return n === 1 ? `one ${word}` : `${n} ${word}${word.endsWith('sh') ? 'es' : 's'}`;
};
