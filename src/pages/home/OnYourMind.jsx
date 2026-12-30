import { useRef } from 'react';
import { useApp } from '../../AppContext';
import { PEOPLE } from '../../data/people';
import { findCatByName } from '../../data/products';
import { MSG } from '../../lib/whatsapp';
import { rise } from '../../lib/motion';
import { href, catHref } from '../../routes';
import useUpdateEffect from '../../hooks/useUpdateEffect';
import OrderButton from '../../components/OrderButton';
import WaLink from '../../components/WaLink';
import Art from '../../art/Art';


const LEDGES = ['var(--brand)', 'var(--accent)', 'var(--dark)'];

/** Eight people, in straight columns. Pick one and see what I would make for them. The question is the name of the shop, on purpose. */
export default function OnYourMind() {
  const { person: i, setPerson } = useApp();
  const person = PEOPLE[i];
  const tabs = useRef([]);
  useUpdateEffect(() => { rise('[data-idea]', 80); }, [i]);

  // Arrow keys move between the people, which is what a screen reader promises when
  // it announces a tab list. Only the selected tab is in the Tab order.
  const onKeyDown = (e) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + PEOPLE.length) % PEOPLE.length;
    setPerson(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="mind tone-sand pour under">
      <div className="wrap">
        <h2 className="h-section mind__q">Who do you want to cheer up?</h2>
        <div role="tablist" aria-label="Who are you thinking of" onKeyDown={onKeyDown} className="mind__who">
          {PEOPLE.map((p, idx) => (
            <button
              key={p.k} id={`who-tab-${idx}`} ref={(el) => { tabs.current[idx] = el; }}
              role="tab" aria-selected={idx === i} aria-controls="who-panel" tabIndex={idx === i ? 0 : -1}
              onClick={() => setPerson(idx)}
            >
              {p.k}
            </button>
          ))}
        </div>

        <div id="who-panel" role="tabpanel" aria-labelledby={`who-tab-${i}`}>
          {person.ideas.length > 0 ? (
            <>
              <div className="mind__ideas">
                {person.ideas.map(([catName, line, opt], n) => {
                  const c = findCatByName(catName);
                  return (
                    <article key={catName} data-idea="1" className="idea">
                      <a className="idea__art" href={catHref(c.id)} aria-label={`See all ${catName.toLowerCase()}`}>
                        <Art cat={c.id} opt={opt || c.options[0].id} on="sand" />
                        <span className="ledge" style={{ '--ledge': LEDGES[n] }} />
                      </a>
                      <h3 className="h-small idea__line">{line}</h3>
                      <div className="idea__do">
                        <OrderButton cat={c} opt={c.options.find((o) => o.id === opt)} who={`My ${person.k.toLowerCase()}`} />
                        <a className="tlink tap" href={catHref(c.id)}>All {catName.toLowerCase()}</a>
                      </div>
                    </article>
                  );
                })}
              </div>
              <a className="tlink tap mind__all" href={`${href('products')}?for=${person.k.toLowerCase().replace(/\s+/g, '-')}`}>
                See my picks for {person.k} on the gifts page
              </a>
            </>
          ) : (
            <div data-idea="1" className="mind__help">
              <p className="h-section">No idea yet? That’s fine.</p>
              <p className="lead">Tell me three things about them, like a habit, a joke you share or a song they play too loud. I’ll suggest something.</p>
              <WaLink text={MSG.suggest}>Chat on WhatsApp</WaLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
