import { useEffect, useRef, useState } from 'react';
import { DAY, smallLine } from '../../data/products';
import { href, catHref } from '../../routes';
import Art from '../../art/Art';
import OrderButton from '../../components/OrderButton';

/**
 * ONE ORDINARY DAY OF THEIRS. The whole catalogue, in the order the gifts turn up
 * in somebody's day: the mug at 7:10 am, the pillow at 11:30 pm. The sky behind them
 * goes from morning to night, and the sun crosses it as you go.
 *
 * The times and moments are `time` and `moment` in data/products.js.
 */
const SKY = { sand: '#F3DCCC', cream: '#FAF5EF', accent: '#DE8A57', brand: '#A8461E', dark: '#6E2B10', ink: '#3F1809' };
const sky = `linear-gradient(90deg, ${DAY.map((c, i) => `${SKY[c.tone]} ${((i + 0.5) / DAY.length) * 100}%`).join(', ')})`;

export default function Day() {
  const strip = useRef(null);
  const [at, setAt] = useState(0);   // 0 = morning, 1 = night

  useEffect(() => {
    const el = strip.current;
    const read = () => setAt(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
    read();
    el.addEventListener('scroll', read, { passive: true });
    return () => el.removeEventListener('scroll', read);
  }, []);

  // drag with a mouse, the way a finger already can
  useEffect(() => {
    const el = strip.current;
    let from = null;
    let moved = 0;
    const down = (e) => { if (e.pointerType === 'mouse' && e.button === 0) { from = [e.clientX, el.scrollLeft]; moved = 0; } };
    const move = (e) => {
      if (!from) return;
      moved = Math.max(moved, Math.abs(e.clientX - from[0]));
      if (moved > 4) { el.classList.add('is-dragging'); el.scrollLeft = from[1] - (e.clientX - from[0]); }
    };
    const up = () => { from = null; el.classList.remove('is-dragging'); };
    const click = (e) => { if (moved > 4) { e.preventDefault(); e.stopPropagation(); moved = 0; } };
    const nodrag = (e) => e.preventDefault();
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    el.addEventListener('click', click, true);
    el.addEventListener('dragstart', nodrag);
    return () => {
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      el.removeEventListener('click', click, true);
      el.removeEventListener('dragstart', nodrag);
    };
  }, []);

  const go = (dir) => strip.current.scrollBy({ left: dir * strip.current.clientWidth * 0.7, behavior: 'smooth' });

  return (
    <section className="day tone-cream pour">
      <div className="wrap day__head">
        <div>
          <h2 className="h-section">All thirteen gifts</h2>
          <p>In the order they’d come up in somebody’s day. Order any of them from right here.</p>
        </div>
        <div className="day__side">
          <div className="day__nav">
            <button type="button" onClick={() => go(-1)} disabled={at < 0.01} aria-label="Earlier in the day"><Arrow flip /></button>
            <button type="button" onClick={() => go(1)} disabled={at > 0.99} aria-label="Later in the day"><Arrow /></button>
            <a className="tlink tap" href={href('products')}>See them all</a>
          </div>
        </div>
      </div>

      <div className="day__window" style={{ '--at': at }}>
        <span className="day__sun" aria-hidden="true" />
        <ul className="day__strip" ref={strip} tabIndex={0} aria-label="The gifts, from morning to night">
          <li className="day__sky" aria-hidden="true" style={{ backgroundImage: sky }} />
          {DAY.map((c) => {
            const opt = c.id === 'mugs' ? c.options.find((o) => o.id === 'magic') : c.options[0];
            return (
              <li key={c.id} className={`hour hour--${c.tone}`}>
                <a href={catHref(c.id)} draggable="false">
                  <span className="hour__time">{c.time}</span>
                  <span className="hour__moment">{c.moment}</span>
                  <span className="hour__art"><Art cat={c.id} opt={opt.id} on={c.tone} lit={0.8} /></span>
                  <span className="hour__name">{c.name}</span>
                  <span className="hour__price">{smallLine(c)}</span>
                </a>
                <OrderButton cat={c} opt={opt} className="btn btn--tone btn--sm hour__order" />
              </li>
            );
          })}
        </ul>
      </div>
      <p className="wrap day__more">Thought of something that isn’t here? <a className="tlink" href={href('request')}>Draw it for me</a>.</p>
    </section>
  );
}

const Arrow = ({ flip }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
);
