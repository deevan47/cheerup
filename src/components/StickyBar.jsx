import { useEffect, useState } from 'react';
import { useApp } from '../AppContext';
import { MSG } from '../lib/whatsapp';
import { useGift } from '../lib/gift';
import { orderText } from '../lib/order';
import Art from '../art/Art';
import WaLink from './WaLink';
import './StickyBar.css';

/**
 * The bar along the bottom of a phone, with the one button that matters.
 *
 * On the Home page it orders the gift that is standing at the top, exactly as it is there, and
 * shows it small beside the words. It is there from the first moment, so nobody has to scroll
 * to find out how to order. On every other page it opens a chat, once you have scrolled a bit.
 *
 * App.jsx decides when it may show (`showBar`): never on the Request or Contact
 * pages, where it covered the form and duplicated its submit button, and never
 * while a field has focus, where it sat on top of what you were typing. It also steps
 * aside while something with a send button of its own (`data-own-send`) is on the screen.
 */
export default function StickyBar() {
  const { barUp, showBar, sheet, page } = useApp();
  const [own, setOwn] = useState(false);
  useEffect(() => {
    const seen = new Set();
    const io = new IntersectionObserver((all) => {
      all.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setOwn(seen.size > 0);
    }, { rootMargin: '-10% 0px -12% 0px' });
    document.querySelectorAll('[data-own-send]').forEach((el) => io.observe(el));
    return () => { io.disconnect(); setOwn(false); };
  }, [page]);
  const home = page === 'home';
  return (
    <div className={`sticky-bar${showBar && (barUp || home) && !sheet && !own ? ' is-up' : ''}`}>
      {home ? <OrderIt /> : <WaLink className="btn btn--primary" text={MSG.order}>Chat on WhatsApp</WaLink>}
    </div>
  );
}

function OrderIt() {
  const g = useGift();
  const { made } = g;
  return (
    <div className="sticky-bar__order">
      <span className="sticky-bar__gift" aria-hidden="true"><Art cat={made.cat} opt={made.opt} say={made.words} photo={made.photo} tint={made.tint} /></span>
      <WaLink className="btn btn--primary" text={MSG.order} say={orderText(g)}>Order this on WhatsApp</WaLink>
    </div>
  );
}
