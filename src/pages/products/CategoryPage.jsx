import { useState } from 'react';
import './Products.css';
import { findCat, fromPrice } from '../../data/products';
import { SITE } from '../../data/site';
import { href, catHref } from '../../routes';
import { price, priceWithUnit } from '../../lib/money';
import { MSG } from '../../lib/whatsapp';
import WaLink, { WaTextLink } from '../../components/WaLink';
import OrderButton from '../../components/OrderButton';
import Personalise from '../../components/Personalise';
import Slot, { hasPhoto } from '../../components/Slot';
import Art from '../../art/Art';
import FrameWall from './FrameWall';

// How far apart the styles stand along the smile, by how many there are (share of the
// screen's width), and where that puts each one: --d is how low the curve is there.
const GAP = { 1: 0, 2: 0.33, 3: 0.27, 4: 0.225, 5: 0.19 };
const place = (i, n) => {
  const u = (i - (n - 1) / 2) * (GAP[n] || 0.9 / n) * 2;
  const d = Math.sqrt(1 - u * u);
  return { '--d': d.toFixed(3), '--r': `${(-7 * (u / d)).toFixed(1)}deg` };
};

/**
 * ONE KIND OF GIFT, ON ITS OWN PAGE: /gifts/mugs, /gifts/photo-frames, ...
 *
 *   1. every style standing along the smile, all wearing what is picked beside them
 *   2. each style printed, its photo pinned beside it, its price (when prices are on) and its buttons
 *   3. two gifts that go well with it (`with` in data/products.js)
 * Photo frames are the exception: ten sizes are one wall, with a slider, to scale.
 */
export default function CategoryPage({ cat }) {
  const n = cat.options.length;
  const from = fromPrice(cat);
  const wall = cat.control === 'slider';
  const ground = ['sand', 'cream'].includes(cat.tone) ? 'accent' : 'sand';

  return (
    <div className="cat">
      <header className={`cat__hero tone-${cat.tone} pour`}>
        <div className="wrap cat__top">
          <div>
            <a className="tlink tap cat__back" href={href('products')}>All gifts</a>
            <h1 className="h-page">{cat.name}</h1>
            <p className="lead">{cat.line}</p>
            <p className="cat__from">{SITE.showPrices
              ? `${from != null ? `From ${price(from)}` : 'Price on request'}. You see the design free before you pay.`
              : 'I’ll send you a free design with the price. You only pay if you like it.'}</p>
          </div>
          <Personalise />
        </div>
        {!wall && (
          <div className={`cat__row cat__row--${n}`}>
            {cat.options.map((o, i) => (
              <a key={o.id} href={`#${cat.id}-${o.id}`} aria-label={o.n} style={place(i, n)}><Art cat={cat.id} opt={o.id} on={cat.tone} /></a>
            ))}
          </div>
        )}
      </header>

      {wall ? <Frames cat={cat} /> : (
        <div className={`opts tone-${ground} pour under`}><div className={`opts__in opts--${n}`}>
          {cat.options.map((o, k) => <Option key={o.id} cat={cat} opt={o} ground={ground} />)}
          <div className="opts__ask">
            <p className="h-small">{n > 1 ? 'Can’t choose? Tell me who it’s for and I’ll pick one.' : 'Not sure it’s right for them? Tell me who it’s for.'}</p>
            <WaTextLink text={MSG.which(cat.name)}>Ask about {cat.name.toLowerCase()}</WaTextLink>
          </div>
        </div></div>
      )}

      <nav className="pager tone-cream pour under" aria-labelledby="goes-with">
        <h2 className="h-section" id="goes-with">Goes well with</h2>
        {cat.with.map(([id, why]) => {
          const c = findCat(id);
          return (
            <a key={id} href={catHref(id)}>
              <Art cat={id} opt={c.options[0].id} on="cream" />
              <span><b>{c.name}</b><small>{why}</small></span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}

const Price = ({ opt }) => (SITE.showPrices
  ? <p className="tag">{opt.price != null ? priceWithUnit(opt.price, opt.unit, opt.from) : 'Price on request'}</p>
  : null);

/** Said plainly on every style whose photo is not in the images/ folder yet. It goes by itself. */
const Drawn = ({ photo }) => (hasPhoto(photo) ? null : <p className="opt__note">This one’s a drawing. I haven’t photographed a real one yet.</p>);

/** One style, printed for them, with the photo of it pinned beside it once there is one. */
function Option({ cat, opt, ground }) {
  return (
    <article className="opt" id={`${cat.id}-${opt.id}`} aria-labelledby={`${cat.id}-${opt.id}-name`}>
      <div className="opt__photo">
        <Art cat={cat.id} opt={opt.id} on={ground} lit={0.8} />
        <Slot n={opt.photo} optional className="opt__snap" sizes="(max-width: 700px) 60vw, 22vw" />
      </div>
      <span className="ledge" />
      <div className="opt__text">
        {SITE.showPrices && <span className="tag-on"><Price opt={opt} /></span>}
        <h2 className="h-small" id={`${cat.id}-${opt.id}-name`}>{opt.n}</h2>
        <p>{opt.d}</p>
        <Drawn photo={opt.photo} />
        <div className="opt__do">
          <OrderButton cat={cat} opt={opt} />
          <WaTextLink text={MSG.question(opt.n, cat.name)}>Ask about this</WaTextLink>
        </div>
      </div>
    </article>
  );
}

/** Photo frames: a room, a slider, and the frame at its real size next to a chair. */
function Frames({ cat }) {
  const [i, setI] = useState(cat.options.findIndex((o) => o.size === 16));
  const opt = cat.options[i];
  const last = cat.options.length - 1;
  return (
    <section className="room">
      <FrameWall size={opt.size} />
      <div className="wrap room__panel">
        <div className="room__size">
          <label htmlFor="frame-size">How big should it be?</label>
          <output htmlFor="frame-size">{opt.size} inches</output>
          <input
            id="frame-size" type="range" className="range" min={0} max={last} step={1} value={i}
            onChange={(e) => setI(Number(e.target.value))} aria-valuetext={`${opt.size} inches`}
            style={{ '--fill': `${(i / last) * 100}%` }}
          />
          <p>{opt.d}</p>
          <Drawn photo={opt.photo} />
        </div>
        <Slot n={opt.photo} className="room__photo" sizes="300px"><Art cat="frames" on="cream" /></Slot>
        <div className="room__do">
          <Price opt={opt} />
          <OrderButton cat={cat} opt={opt} className="btn btn--primary" />
          <WaTextLink text={MSG.question(opt.n, cat.name)}>Ask about this</WaTextLink>
        </div>
      </div>
    </section>
  );
}
