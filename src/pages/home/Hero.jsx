import { useEffect, useRef, useState } from 'react';
import { CATS, findCat, SHELF_ORDER } from '../../data/products';
import { blends } from '../../art/parts';
import { MSG } from '../../lib/whatsapp';
import { orderText } from '../../lib/order';
import { hop, reducedMotion } from '../../lib/motion';
import { DEMO, partAt, shownBy, useGift } from '../../lib/gift';
import Art from '../../art/Art';
import WaLink from '../../components/WaLink';
import { byWhen, useNow } from '../../lib/when';
import { ColourButton, NameTag, PhotoCard } from '../../components/Personalise';
import Adjust, { Fit } from '../../components/Adjust';
import { PLACE } from '../../art/zones';
import { SITE } from '../../data/site';

const N = SHELF_ORDER.length;

/**
 * THE WHOLE IDEA, IN ONE SCREEN. The name, a gift, and everything on it that can be changed.
 *
 * "Cheer Up" is the biggest thing on the page, so it is what a first visit leaves behind. The
 * promise under it is kept right there. All thirteen gifts are in a row, so it is plain there is
 * more than one, and the one that is picked stands big in the middle, with an empty print on
 * one side for their photo and a tag tied to it on the other for their words. Nobody has to
 * look for where to put them. Before anyone touches it, an example plays through once, one
 * change at a time, over four of the gifts, and the part that is changing lights up.
 *
 * And it can be ordered from here: the style, the colour and one button are right under it, and
 * the message that button writes says everything that is on the screen.
 *
 * Once a photo is on it, the photo can be dragged, sized and turned right there on the gift.
 */
export default function Hero() {
  const g = useGift();
  const { made, step, nextStep, demoDone } = g;
  const now = useNow();
  const [busy, setBusy] = useState(false);   // the visitor has started: the example stops
  const hero = useRef(null);
  const stage = useRef(null);
  const name = useRef(null);

  // the example's photo, fetched early so it is there when its turn comes
  useEffect(() => { const t = setTimeout(() => DEMO.forEach((d) => { if (d.photo) new Image().src = d.photo.src; }), 900); return () => clearTimeout(t); }, []);

  const touched = busy || g.words || g.tint || g.photo || g.cat;
  useEffect(() => {
    if (touched || demoDone || reducedMotion()) return undefined;
    let t = 0;
    // it waits while the hero is off screen, so nothing changes mid-story below
    const tick = () => { if (window.scrollY < window.innerHeight * 0.5) nextStep(); else t = setTimeout(tick, 1000); };
    t = setTimeout(tick, step ? 750 : 1300);
    return () => clearTimeout(t);
  }, [touched, demoDone, step, nextStep]);
  const lit = touched ? '' : partAt(step);

  const mid = SHELF_ORDER.findIndex((c) => c.id === made.cat);
  const show = (id) => { setBusy(true); g.setCat(id); };
  const turn = (by) => show(SHELF_ORDER[(mid + by + N) % N].id);

  // the middle gift jumps when something on it changes
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const art = stage.current && stage.current.querySelector('[data-o="0"] .art');
    if (art && window.scrollY < window.innerHeight) hop([art], 10);
  }, [made.words, made.tint, made.photo]);

  // the name does what it says: once when the page opens, when they add a photo, and on a tap
  const cheer = () => hop(name.current.querySelectorAll('i'), 26);
  useEffect(() => { const t = setTimeout(cheer, g.photo ? 200 : 700); return () => clearTimeout(t); }, [g.photo]);

  // "any colour" in the headline opens the colour, and so on. The words only need the cursor.
  const work = (k) => {
    const field = hero.current.querySelector(`[data-part="${k}"] input`);
    field.focus();
    if (k !== 'words') field.click();
  };
  const say = (k, text, end) => (
    <span className="hero__bit"><span className={`hero__any${touched || shownBy(step, k) ? ' is-on' : ''}`} onClick={() => work(k)}>{text}</span>{end}</span>
  );
  const part = (k) => ({ 'data-part': k, className: lit === k ? 'is-lit' : '' });

  // On a phone the row of gifts is wider than the screen. It follows the one that is picked. Only
  // the row moves, never the page.
  const row = useRef(null);
  const settled = useRef(false);
  useEffect(() => {
    if (!settled.current) { settled.current = true; return; }
    const at = row.current.querySelector('[aria-pressed="true"]');
    if (row.current.scrollWidth > row.current.clientWidth) row.current.scrollTo({ left: at.offsetLeft - (row.current.clientWidth - at.offsetWidth) / 2, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }, [made.cat]);

  // a swipe on the big gift goes to the next one
  const from = useRef(null);
  const swiped = useRef(false);
  const down = (e) => { from.current = e.clientX; swiped.current = false; };
  const up = (e) => {
    if (from.current == null) return;
    const by = e.clientX - from.current;
    from.current = null;
    if (Math.abs(by) > 36) { swiped.current = true; turn(by < 0 ? 1 : -1); }
  };

  const cat = findCat(made.cat) || CATS[0];
  const theirs = Boolean(g.photo || g.words);

  return (
    <section className="hero" ref={hero}>
      <div className="hero__scene">
        <div className="hero__bowl tone-brand">
          <div className="hero__top">
            <h1 className="hero__say" aria-label={`${SITE.name}. Any colour, any words, any photo. All of it is your choice.`}>
              <span className="hero__name" ref={name} onClick={cheer}>
                {SITE.name.split(' ').map((w, n) => <span key={w}>{n > 0 && ' '}{[...w].map((l, i) => <i key={i}>{l}</i>)}</span>)}
              </span>{' '}
              <span className="hero__line">
                {say('tint', 'Any colour', ',')} {say('words', 'any words', ',')} {say('photo', 'any photo', '.')} <span className="hero__bit">All of it is your choice.</span>
              </span>
            </h1>
            <p className="hero__pitch">
              <span>Personalised gifts, delivered across Pune.</span> Say yes {now ? 'now' : 'today'} and it’s there by <b>{now ? byWhen(now) : 'this time tomorrow'}</b>.
            </p>
          </div>

          <div className={`lineup${lit === 'cat' ? ' is-lit' : ''}`} role="group" aria-label={`${N} gifts to pick from`} onPointerDown={() => setBusy(true)}>
            <p className="lineup__say"><b>{N} gifts.</b> Pick any one to try it.</p>
            <div className="lineup__row" ref={row}>
              {SHELF_ORDER.map((c) => (
                <button key={c.id} type="button" aria-pressed={c.id === made.cat} onClick={() => show(c.id)}>
                  <Art cat={c.id} opt={c.options[0].id} on="brand" />
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="stage" ref={stage} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { from.current = null; }}>
            <span className={`stage__light${blends(made.tint, 'brand') ? ' is-on' : ''}`} aria-hidden="true" />
            <span className="stage__smile" aria-hidden="true" />
            <svg className="stage__string" viewBox="0 0 100 60" aria-hidden="true"><path d="M2 14C26 2 38 58 62 44S84 22 98 30" /></svg>
            {SHELF_ORDER.map((c, i) => {
              const o = ((i - mid + N + Math.floor(N / 2)) % N) - Math.floor(N / 2);
              const now = o === 0;
              return (
                <button
                  key={c.id} type="button" className="stage__gift" data-o={o} tabIndex={-1} aria-hidden="true"
                  onClick={() => { if (!now && !swiped.current) turn(o); }}
                >
                  {now ? <Art cat={c.id} opt={made.opt} say={made.words} photo={made.photo} place={g.photo ? g.place : PLACE} tint={made.tint} lit={1} /> : <Art cat={c.id} opt={c.options[0].id} lit={1} />}
                </button>
              );
            })}
            <Adjust className="stage__adjust" cat={cat.id} opt={made.opt} words={Boolean(made.words)} />
          </div>
        </div>

        <div className="yours" onPointerDown={() => setBusy(true)} onFocus={() => setBusy(true)}>
          <PhotoCard {...part('photo')} />
          <svg className="yours__arrow" viewBox="0 0 80 44" aria-hidden="true"><path d="M4 34C16 6 48 2 72 24M72 24L58 21M72 24L70 9" /></svg>
          <NameTag {...part('words')} />
        </div>
      </div>

      <div className="maker" onPointerDown={() => setBusy(true)} onFocus={() => setBusy(true)}>
        <Fit cat={cat.id} opt={made.opt} drag />
        <p className="maker__free">{theirs
          ? <><b>Like how it looks?</b> Order it and I’ll send you the real design first, also free.</>
          : <><b>It’s free to see.</b> Add a photo or a name and it shows up on the gift.</>}
        </p>
        <div className="maker__row" data-own-send>
          <label className={`maker__style${cat.options.length > 1 ? '' : ' is-only'}`}>
            <small>{cat.pick}</small>
            <select className="box" value={made.opt} disabled={cat.options.length < 2} onChange={(e) => g.setCat(cat.id, e.target.value)}>{cat.options.map((o) => <option key={o.id} value={o.id}>{o.n}</option>)}</select>
          </label>
          <ColourButton data-part="tint" value={made.tint} className={`maker__hue${lit === 'tint' ? ' is-lit' : ''}`} />
          <WaLink className="btn btn--primary maker__go" text={MSG.order} say={orderText(g)}>
            Order this on WhatsApp
          </WaLink>
        </div>
        <p className="maker__so">Nothing to pay now. I’m {SITE.founderName}, and I’ve delivered {SITE.delivered} gifts so far.</p>
      </div>
    </section>
  );
}
