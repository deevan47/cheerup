import { useEffect, useMemo, useRef, useState } from 'react';
import './Products.css';
import { GROUPS, SHELF_ORDER, findCatByName, lowestPrice, smallLine } from '../../data/products';
import { PEOPLE } from '../../data/people';
import { SITE } from '../../data/site';
import { href, catHref } from '../../routes';
import { price } from '../../lib/money';
import { MSG } from '../../lib/whatsapp';
import WaLink from '../../components/WaLink';
import OrderButton from '../../components/OrderButton';
import Personalise from '../../components/Personalise';
import Art from '../../art/Art';

/**
 * THE GIFTS PAGE. Every kind of gift, all of them already printed with the words, photo
 * and colour picked at the top.
 *
 * Search and person live in the URL (/gifts/?for=dad&q=mug), so a filtered page can be
 * shared, and the Home page links to "my picks for Mum". The page is pre-rendered
 * unfiltered; the URL is read in the browser. What they type for a gift is never put in the URL.
 */

// The people with ideas, as chips. "Not sure yet" has none, so it is left out.
const WHO = PEOPLE.filter((p) => p.ideas.length).map((p) => ({
  ...p,
  slug: p.k.toLowerCase().replace(/\s+/g, '-'),
}));

// Lower case, no punctuation, so "T-shirt", "tshirt" and "t shirt" all meet.
const norm = (s) => String(s).toLowerCase().replace(/[’'\-–.,()“”"]/g, '').replace(/\s+/g, ' ');
// A search word has to start a word in the text: "chai" finds chai, not keychains.
const has = (text, t) => ` ${text}`.includes(` ${t}`);

export default function Products() {
  const [q, setQ] = useState('');
  const [who, setWho] = useState(null);   // a slug from WHO, or null for anyone
  const searchRef = useRef(null);
  const ready = useRef(false);

  // read ?for= and ?q= once, in the browser
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const f = p.get('for');
    if (f && WHO.some((w) => w.slug === f)) setWho(f);
    if (p.get('q')) setQ(p.get('q'));
    ready.current = true;
  }, []);

  // write them back once typing stops, so a filtered page can be shared
  useEffect(() => {
    if (!ready.current) return undefined;
    const t = setTimeout(() => {
      const p = new URLSearchParams();
      if (who) p.set('for', who);
      if (q.trim()) p.set('q', q.trim());
      const qs = p.toString();
      const url = `${window.location.pathname}${qs ? `?${qs}` : ''}`;
      if (url !== `${window.location.pathname}${window.location.search}`) window.history.replaceState(null, '', url);
    }, 700);
    return () => clearTimeout(t);
  }, [q, who]);

  const person = WHO.find((w) => w.slug === who);
  const found = useMemo(() => findGifts(q, person), [q, person]);
  const filtering = Boolean(q.trim() || person);
  const clear = () => { setQ(''); setWho(null); searchRef.current?.focus(); };

  return (
    <div className="products">
      <div className="products__top tone-cream pour">
      <header className="wrap products__head">
        <div>
          <h1 className="h-page">Pick a gift. <br />Change all{'\u00a0'}of{'\u00a0'}it.</h1>
          <p className="lead">Thirteen kinds{SITE.showPrices ? `, from ${price(lowestPrice())}` : ''}, all made to order and delivered within 24 hours. Type your words or add a photo here, and you’ll see it on every gift below.</p>
        </div>
        <div className="pile" aria-hidden="true">
          <Art cat="clothing" opt="tee" on="cream" /><Art cat="mugs" opt="colour" on="cream" /><Art cat="keychains" opt="heart" on="cream" />
        </div>
      </header>

      <div className="wrap tools">
        <Personalise />
        <fieldset className="tools__who">
          <legend>Who’s it for?</legend>
          <div className="tools__chips">
            <button type="button" className="chip" aria-pressed={!who} onClick={() => setWho(null)}>Anyone</button>
            {WHO.map((w) => (
              <button key={w.slug} type="button" className="chip" aria-pressed={who === w.slug} onClick={() => setWho(who === w.slug ? null : w.slug)}>{w.k}</button>
            ))}
          </div>
        </fieldset>
        <div className="tools__find">
          <label htmlFor="gift-search">Looking for something?</label>
          <input
            id="gift-search" ref={searchRef} type="search" autoComplete="off" enterKeyHint="search"
            placeholder="mug, cushion, heart" value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Escape' && q) { e.preventDefault(); setQ(''); } }}
          />
        </div>
        <p className={filtering ? 'tools__count' : 'sr-only'} aria-live="polite">
          {countLine(found.length, person, q)}{' '}
          {filtering && <button type="button" className="tlink" onClick={clear}>Show all gifts</button>}
        </p>
      </div>
      </div>

      {!filtering && GROUPS.map((g) => {
        const cats = SHELF_ORDER.filter((c) => c.group === g.id);
        return (
          <section key={g.id} className={`chapter tone-${g.tone} pour${g.tone === 'cream' ? '' : ' under'}`} aria-labelledby={`chapter-${g.id}`}>
            <header className="wrap chapter__head">
              <h2 className="h-section" id={`chapter-${g.id}`}>{g.name}</h2>
              <p>{g.line}</p>
            </header>
            <ul className={`shelf shelf--${cats.length}`}>{cats.map((c) => <Item key={c.id} cat={c} on={g.tone} />)}</ul>
          </section>
        );
      })}

      {filtering && found.length > 0 && (
        <div className="chapter chapter--found tone-sand pour under"><ul className={`shelf shelf--${Math.min(5, found.length)}`}>{found.map((f) => <Item key={f.cat.id} on="sand" who={person ? `My ${person.k.toLowerCase()}` : ''} {...f} />)}</ul></div>
      )}

      {filtering && found.length === 0 && (
        <div className="wrap none">
          <p className="h-section">I don’t make “{q.trim()}” yet.</p>
          <p className="lead">I might be able to, though. Tell me what you’re after.</p>
          <div className="none__do">
            <a className="btn btn--primary" href={href('request')}>Draw it for me</a>
            <WaLink className="btn btn--outline" text={`Hi Deevan, do you make ${q.trim()}?`}>Ask about this</WaLink>
          </div>
        </div>
      )}

      <a className="wish tone-cream pour under" href={href('request')}>
        <span className="h-section">Not here? Draw it.</span>
        <span className="lead">There’s a sketchpad on the next page. Bad drawings are fine.</span>
      </a>
    </div>
  );
}

// These have a hook, so they hang from the smile instead of standing on it.
const HANGS = ['frames', 'keychains'];

/**
 * One kind of gift, standing on its own smile, with a tag hanging off it (see smallLine).
 * The gift is a link to its own page, and the button under it orders it right here.
 *   on    the tone of the shelf behind it
 *   opt   the style a search pointed at: drawn here, and the link goes to it
 *   note  the line written for the person picked in "Who's it for?"
 *   who   that person, so the order panel already knows
 */
function Item({ cat, on, opt = null, note = null, who = '' }) {
  const show = opt || cat.options[0];
  return (
    <li className={`item${HANGS.includes(cat.id) ? ' item--hangs' : ''}`} id={cat.id}>
      <a href={`${catHref(cat.id)}${opt ? `#${cat.id}-${opt.id}` : ''}`}>
        <span className="item__art"><Art cat={cat.id} opt={show.id} on={on} lit={0.8} /></span>
        <span className="ledge" />
        <span className="tag-on"><span className="tag">{smallLine(cat)}</span></span>
        <span className="item__name">{cat.name}</span>
        <span className="item__line">{note || cat.line}{opt ? ` In ${opt.n.toLowerCase()}.` : ''}</span>
      </a>
      <OrderButton cat={cat} opt={show} who={who} className="btn btn--tone btn--sm item__order" />
    </li>
  );
}

/**
 * The gifts that match a search and a person, in order.
 *
 * Every word typed has to start a word somewhere in the gift: its name, line,
 * search tags, or one of its options. When the words point at one option more
 * than the rest ("heart" in Mugs), that option is `opt`.
 * A person narrows the list to their three ideas, in the order written in
 * data/people.js, with the idea's line as `note`.
 */
function findGifts(q, person) {
  const terms = norm(q).trim().split(' ').filter(Boolean);
  const base = person
    ? person.ideas.map(([name, line]) => ({ cat: findCatByName(name), note: line })).filter((x) => x.cat)
    : SHELF_ORDER.map((cat) => ({ cat, note: null }));

  return base.flatMap(({ cat, note }) => {
    if (!terms.length) return [{ cat, note, opt: null }];
    const catText = norm(`${cat.name} ${cat.line} ${cat.tags || ''}`);
    const hits = cat.options.map((o) => terms.every((t) => has(`${catText} ${norm(`${o.n} ${o.d}`)}`, t)));
    if (!hits.some(Boolean)) return [];
    const own = cat.options.map((o, k) => (hits[k] ? terms.filter((t) => has(norm(`${o.n} ${o.d}`), t)).length : -1));
    const best = Math.max(...own);
    const opt = best > 0 && own.some((x) => x !== best) ? cat.options[own.indexOf(best)] : null;
    return [{ cat, note, opt }];
  });
}

function countLine(n, person, q) {
  const gifts = `${n} ${n === 1 ? 'kind of gift' : 'kinds of gift'}`;
  if (person && q.trim()) return `${gifts} for ${person.k} matching “${q.trim()}”`;
  if (person) return `Three ideas for ${person.k}`;
  if (q.trim()) return `${gifts} matching “${q.trim()}”`;
  return gifts;
}
