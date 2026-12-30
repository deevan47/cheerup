import { useState } from 'react';
import { CATS } from '../../data/products';
import { price, priceWithUnit } from '../../lib/money';
import { href } from '../../routes';
import { SITE } from '../../data/site';

// Every option that has a price, so the bill always shows real figures.
const PRICED = CATS.flatMap((c) => c.options.filter((o) => o.price != null).map((o) => ({ id: `${c.id}-${o.id}`, n: o.n, price: o.price, unit: o.unit, from: o.from })));

/**
 * THE BILL. When money moves: nothing today, 70% when the design is approved, the rest
 * at the door. With prices on (`showPrices` in data/site.js) it is a real gift's bill, in
 * rupees, and the gift can be changed. With prices off it shows the shares.
 */
export default function Bill() {
  return (
    <section className="money tone-brand pour under">
      <div className="wrap money__grid">
        <div className="money__text">
          <h2 className="h-section">Seeing the design is free.</h2>
          <p className="lead">I design it first and send it to you. If you don’t like it, don’t order it. All it’ll cost you is a few minutes of chatting.</p>
          <dl className="money__net">
            <div><dt>Arrives damaged, or not what you approved?</dt><dd>Send a photo within 24 hours. I reprint it or <a className="tlink" href={href('refund')}>refund it</a>.</dd></div>
            <div><dt>Changed your mind?</dt><dd>Cancel any time before printing for a full refund.</dd></div>
            <div><dt>Worried about scams?</dt><dd>I never ask for card details or OTPs. It’s <a className="tlink" href={href('terms')}>in the terms</a>.</dd></div>
          </dl>
        </div>

        <div className="bill" aria-label={SITE.showPrices ? 'An example bill' : 'How you pay'} role="group">
          <p className="bill__top"><span>Cheer Up, Pune</span><span>Your gift</span></p>
          {SITE.showPrices ? <InRupees /> : (
            <>
              <Rows today="Free" yes="70%" door="30%" />
              <p className="bill__foot">The price comes with your free design. If your area has a delivery charge, I tell you that in the chat too, before you pay anything.</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

const Rows = ({ today, yes, door }) => (
  <ol className="bill__rows">
    <li><span>Today, to see the design<small>Change it as many times as you like</small></span><b key={`a${today}`}>{today}</b></li>
    <li><span>When you say yes<small>{SITE.showPrices ? '70%, on' : 'On'} WhatsApp. Then it goes to print</small></span><b key={`b${yes}`}>{yes}</b></li>
    <li><span>At the door<small>The last {SITE.showPrices ? '30%' : 'part'}, once it’s in their hands</small></span><b key={`c${door}`}>{door}</b></li>
  </ol>
);

/** One gift's bill. Pick another gift, or more of them, and it adds up again. */
function InRupees() {
  const [id, setId] = useState('mugs-magic');
  const [qty, setQty] = useState(1);
  const item = PRICED.find((x) => x.id === id) || PRICED[0];
  const total = item.price * qty;
  const now = Math.round(total * 0.7);

  return (
    <>
      <div className="bill__pick">
        <label htmlFor="bill-item" className="sr-only">Pick a gift to see its bill</label>
        <select id="bill-item" value={id} onChange={(e) => setId(e.target.value)}>
          {PRICED.map((x) => <option key={x.id} value={x.id}>{x.n}, {priceWithUnit(x.price, x.unit, x.from).replace('From', 'from')}</option>)}
        </select>
        <div className="bill__qty">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty === 1} aria-label="One fewer">−</button>
          <output aria-live="polite">{qty}</output>
          <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="One more">+</button>
        </div>
      </div>
      <Rows today={price(0)} yes={price(now)} door={price(total - now)} />
      <p className="bill__total"><span>Total</span><b key={total}>{price(total)}</b></p>
      <p className="bill__foot">An example. If your area has a delivery charge, I tell you in the chat before you pay anything.</p>
    </>
  );
}
