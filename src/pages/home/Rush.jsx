import { useDeferredValue, useState } from 'react';
import { useGift } from '../../lib/gift';
import { MSG } from '../../lib/whatsapp';
import { HOUR, clockDay, later, onTheHour, useNow } from '../../lib/when';
import { PLACE } from '../../art/zones';
import Art from '../../art/Art';
import WaLink from '../../components/WaLink';

const [MIN, MAX, START] = [3, 72, 30];   // hours from now
const clamp = (n) => Math.max(0, Math.min(1, n));

/**
 * FORGOT? The lower edge of this section is the logo's smile, and it is the slider.
 *
 * Left is a few hours from now, and the mouth is straight. The more time there is, the
 * more it smiles. The visitor's own gift rides along it. Under 24 hours it promises
 * nothing: 24 is the longest an order takes, so it says to ask.
 *
 * The slide hint and the button stand on a strip in the next section's colour (`rush__foot`).
 * If another section follows this one, give that strip its tone.
 *
 * A real <input type="range"> lies over the edge, so a finger, a mouse, the arrow keys
 * and a screen reader all work it.
 */
export default function Rush() {
  const g = useGift();
  const made = useDeferredValue(g.made);
  const place = useDeferredValue(g.photo ? g.place : PLACE);
  const now = useNow();
  const [h, setH] = useState(START);

  const t = (h - MIN) / (MAX - MIN);
  const u = (t * 2 - 1) * 0.8;               // where the gift is on the curve, -1 to 1
  const f = clamp((h - 8) / 52);             // how much of a smile it is
  const down = Math.sqrt(1 - u * u);
  const lean = (-u / down) * f * 9;

  // the moment they need it, on the hour
  const need = now && onTheHour(later(now, h));
  const by = need && later(need, -24);
  const when = need ? clockDay(need, now) : h >= 48 ? 'in a few days' : 'tomorrow';
  const [say, more] = h < 24
    ? ['That’s tight, so ask me now.', '24 hours is the longest I take, and sometimes I’m quicker. Message me and I’ll tell you if I can make it.']
    : !now || by - now < HOUR
      ? ['You’ve just made it.', 'Say yes to the design now and it’s at their door before then.']
      : [h < 48 ? 'You’re safe.' : 'You have time.', <>Say yes to the design by <b>{clockDay(by, now)}</b> and it’s at their door before then.</>];

  return (
    <section className="rush" style={{ '--f': f.toFixed(3), '--t': t.toFixed(4), '--d': down.toFixed(4), '--lean': `${lean.toFixed(2)}deg` }}>
      <div className="rush__top tone-accent pour under">
        <div className="wrap rush__in">
          <h2 className="h-section">Forgot? It&nbsp;happens.</h2>
          <div className="rush__say" aria-live="polite">
            <p className="h-small">{say}</p>
            <p>{more}</p>
          </div>
        </div>
        <div className="rush__edge">
          <span className="rush__end">In 3 hours</span><span className="rush__end">In 3 days</span>
          <input
            type="range" min={MIN} max={MAX} step={1} value={h} onChange={(e) => setH(Number(e.target.value))}
            aria-label="When do you need it?" aria-valuetext={when}
          />
          <div className="rush__ride" aria-hidden="true">
            <span className="rush__when"><small>I need it by</small><b>{when}</b></span>
            <Art cat={made.cat} opt={made.opt} say={made.words} photo={made.photo} place={place} tint={made.tint === 'accent' ? 'white' : made.tint} lit={1} />
          </div>
        </div>
      </div>
      {/* in the colour the next section opens in, so the curve above it has something to dip into */}
      <div className="rush__foot tone-ink pour">
        <p>Slide to when you need it</p>
        <WaLink className="btn btn--light" text={MSG.need(now ? when : '')}>I need it by then</WaLink>
      </div>
    </section>
  );
}
