import { memo, useId } from 'react';
import { sayOf } from '../data/products';
import { usePrint } from '../lib/gift';
import { blends, tintOf } from './parts';
import { zoneOf } from './zones';
import * as G from './gifts';
import './art.css';

// Which gift belongs to which category id in data/products.js.
const DRAW = {
  mugs: (p) => (p.opt === 'tea' ? <G.TeaCup {...p} /> : <G.Mug {...p} />),
  frames: G.Frame, polaroids: G.Polaroid, magnets: G.Magnet, cases: G.Case, pillows: G.Pillow,
  calendars: G.Calendar, keychains: G.Keychain, glass: G.Glass, mirror: G.Mirror,
  cube: G.Cube, magazines: G.Magazine, clothing: G.Clothing,
};

/**
 * A gift, with the visitor's own words and photo printed on it.
 *
 *   <Art cat="mugs" opt="magic" />
 *
 * With no words typed it says the line that style has in data/products.js. Once there is a
 * photo and still no words, the photo has the gift to itself.
 *
 * Decorative by default: the gift's real name is always in text beside it.
 *   say, photo, tint, place   what is on it here, instead of what the visitor chose
 *   on                        the tone it stands on. With it, the gift also takes the colour the
 *                             visitor picked, unless that would make it vanish into the ground
 * Anything else you pass (reveal, lit) goes to the gift itself.
 *
 * It is drawn again only when something on it changes, and after the box the visitor is
 * typing in has answered (usePrint), so typing stays quick with fifty gifts on a page.
 */
function Art({ cat, opt, say, photo, tint, place, on, className = '', style, ...rest }) {
  const gift = usePrint();
  const z = zoneOf(cat, opt);
  const usual = sayOf(cat, opt);
  const pic = z.photo ? photo || gift.photo : null;
  const colour = tint || (on && gift.tint && !blends(gift.tint, on) ? gift.tint : '');
  const k = `a${useId().replace(/[^\w]/g, '')}`;
  const Draw = DRAW[cat] || G.Mug;
  return (
    <svg className={`art ${className}`} style={style} viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <Draw z={z} say={say || gift.words || (pic ? '' : usual)} usual={usual} photo={pic} place={place || gift.place} paint={tintOf(colour)} opt={opt} on={on} k={k} {...rest} />
    </svg>
  );
}
export default memo(Art);
