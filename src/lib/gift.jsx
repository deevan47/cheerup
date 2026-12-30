// THE VISITOR'S GIFT. The one idea the whole site runs on.
//
// Any colour, any words, any photo. On the Home page a visitor picks a gift and changes
// all three. From then on every gift on every page wears the same things. The preview is
// the product, so the site is one.
//
// Privacy: none of it is ever sent anywhere. The words and colour are kept in
// sessionStorage (gone when the tab closes) and the photo only in memory. The Privacy
// page says so; if this file ever changes that, change the page too.
import { tintOf } from '../art/parts';
import { PLACE, tidyPlace } from '../art/zones';
import { sayOf, findCat } from '../data/products';
import deevan from '../real/deevan.webp';
import { createContext, useCallback, useContext, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';

const KEYS = { words: 'cu-words', tint: 'cu-tint' };
export const WORDS_MAX = 30;

// THE EXAMPLE, shown once on the Home page before the visitor touches anything. One thing
// changes at a time: the colour, the words, the photo, and the gift itself, three times over,
// so nobody leaves thinking there is only a mug. Each line below says only what changes.
// `cat` is an id in data/products.js, `tint` one of TINTS in art/parts.jsx (a visitor can also
// pick any '#rrggbb'). `photo` is { src, r }: a picture in src/real/ and its width divided by
// its height. The one here is Deevan, a real photo of the person who makes the gifts. To take
// it off the Home page's T-shirt, delete that line. It goes the moment a visitor changes anything.
// It is over in about five seconds: long enough to see that everything changes, short enough
// not to pull at somebody who is already reading.
export const DEMO = [
  { cat: 'mugs', tint: 'white', words: 'But first, chai', photo: null },
  { tint: 'ink' },
  { cat: 'pillows' },
  { words: 'Hi from Pune' },
  { cat: 'cases' },
  { cat: 'clothing' },
  { photo: { src: deevan, r: 1 } },
];
// what the gift looks like at each step, everything before it included
const LOOKS = DEMO.reduce((all, d) => [...all, { ...all[all.length - 1], ...d }], []);
const LAST = DEMO.length;   // one step more than there are looks: nothing changes, the highlight goes off
/** What changes at this step of the example: 'cat', 'tint', 'words', 'photo', or '' at the start and the end. */
export const partAt = (step) => (step > 0 && DEMO[step] ? Object.keys(DEMO[step])[0] : '');
/** Whether the example has shown this part changing yet. */
export const shownBy = (step, part) => step >= DEMO.findIndex((d, i) => i > 0 && part in d);

const GiftContext = createContext({ words: '', tint: '', photo: null, place: PLACE });
export const useGift = () => useContext(GiftContext);

/** The visitor's words, colour, photo and where they put it, for the gifts themselves. It follows a moment behind useGift(). */
const PrintContext = createContext({ words: '', tint: '', photo: null, place: PLACE });
export const usePrint = () => useContext(PrintContext);

const tidy = (v, max) => v.replace(/\s+/g, ' ').replace(/^\s/, '').slice(0, max);

export function GiftProvider({ children }) {
  const [words, setTypedWords] = useState('');
  const [tint, setTint] = useState('');
  const [cat, setKind] = useState('');
  const [opt, setOpt] = useState('');             // which style of it: an option's id, '' for the first one
  const [step, setStep] = useState(0);
  const [photo, setPhoto] = useState(null);
  const [photoError, setPhotoError] = useState('');
  const [place, setPlaceNow] = useState(PLACE);   // how big the photo is, where, and turned how far
  const [still, setStill] = useState(PLACE);      // the same, once their finger has stopped
  const loaded = useRef(false);

  // read what was saved after hydration, so the pre-rendered HTML still matches
  useEffect(() => {
    try {
      setTypedWords((sessionStorage.getItem(KEYS.words) || '').slice(0, WORDS_MAX));
      const saved = sessionStorage.getItem(KEYS.tint) || '';
      setTint(tintOf(saved) ? saved : '');
    } catch { /* storage blocked */ }
  }, []);
  useEffect(() => {
    if (!loaded.current) { loaded.current = true; return; }
    try {
      Object.entries({ words, tint }).forEach(([k, v]) => (v ? sessionStorage.setItem(KEYS[k], v) : sessionStorage.removeItem(KEYS[k])));
    } catch { /* storage blocked */ }
  }, [words, tint]);

  // The gift under the finger moves at once. The fifty others wait until it stops.
  useEffect(() => { const t = setTimeout(() => setStill(place), 160); return () => clearTimeout(t); }, [place]);
  const setPlace = useCallback((p) => setPlaceNow((was) => tidyPlace(typeof p === 'function' ? p(was) : { ...was, ...p })), []);

  const setWords = useCallback((v) => setTypedWords(tidy(v, WORDS_MAX)), []);
  const setCat = useCallback((id, style = '') => { setKind(id); setOpt(style); }, []);
  const nextStep = useCallback(() => setStep((i) => Math.min(i + 1, LAST)), []);

  /** Shrinks the picked photo in the browser, so fifty gifts with it on stay quick. */
  const pickPhoto = useCallback(async (file) => {
    if (!file) return;
    setPhotoError('');
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const s = Math.min(1, 720 / Math.min(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * s);
      c.height = Math.round(img.naturalHeight * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      setPhoto({ src: c.toDataURL('image/jpeg', 0.84), r: c.width / c.height });
      setPlaceNow(PLACE);
    } catch {
      setPhotoError('This browser can’t open that photo. Try a JPG, or just send it to me on WhatsApp.');
    } finally {
      URL.revokeObjectURL(url);
    }
  }, []);
  const clearPhoto = useCallback(() => { setPhoto(null); setPhotoError(''); setPlaceNow(PLACE); }, []);

  const value = useMemo(() => {
    const mine = Boolean(words.trim() || tint || cat || photo);   // they have started, so the example's photo and words go
    const look = LOOKS[Math.min(step, LOOKS.length - 1)];
    const kind = cat || look.cat;
    const style = findCat(kind).options.some((o) => o.id === opt) ? opt : findCat(kind).options[0].id;
    const usual = cat || photo ? sayOf(kind, style) : look.words;
    return {
      // what the visitor chose ('' or null where they have not yet)
      words, setWords, tint, setTint, cat, setCat, photo, pickPhoto, clearPhoto, photoError, place, setPlace,
      // the gift in the maker: theirs where they chose, the example where they did not.
      // With their photo and no words, the photo has it to itself. `usual` is what the box suggests.
      made: { words: words.trim() || (photo ? '' : usual), usual, tint: tint || look.tint, photo: photo || (mine ? null : look.photo), cat: kind, opt: style },
      step, nextStep, demoDone: step >= LAST,
    };
  }, [words, tint, cat, opt, step, photo, place, photoError, setWords, setPlace, setCat, nextStep, pickPhoto, clearPhoto]);
  const print = useDeferredValue(useMemo(() => ({ words: words.trim(), tint, photo, place: still }), [words, tint, photo, still]));

  return <GiftContext.Provider value={value}><PrintContext.Provider value={print}>{children}</PrintContext.Provider></GiftContext.Provider>;
}
