import { useRef, useState } from 'react';
import './Request.css';
import { MSG } from '../../lib/whatsapp';
import { reducedMotion } from '../../lib/motion';
import WaLink from '../../components/WaLink';
import Sketch from './Sketch';

// What kind of request is it? One choice, so these are radios, not toggles.
const BULK = 'A bulk or team order';
const KINDS = ['A new product', 'A gift for a specific need', BULK, 'A change to something you make', 'A suggestion for you'];
const today = () => new Date().toISOString().slice(0, 10);

export default function Request() {
  const [f, setF] = useState({ name: '', kind: KINDS[0], what: '', qty: '', when: '', area: '', budget: '' });
  // the value is read now, not inside the updater: see the note in pages/faq/Faq.jsx
  const set = (k) => (e) => { const { value } = e.target; setF((v) => ({ ...v, [k]: value })); };
  // null until something is drawn, then what it was drawn on
  const [drawn, setDrawn] = useState(null);
  // the line for teams and classes: picks that kind, and puts the cursor on "How many?"
  const qty = useRef(null);
  const many = () => { setF((v) => ({ ...v, kind: BULK })); qty.current.focus({ preventScroll: true }); qty.current.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' }); };
  const say = `${MSG.request(f)}${drawn ? '\nI’ve drawn it too, sending the sketch here.' : ''}`;

  return (
    <section className="request tone-sand pour">
      <div className="wrap">
        <div className="request__head">
          <h1 className="h-page">Can’t find it? Draw it.</h1>
          <p className="lead">Stick figures are fine. Show me roughly what you mean and I’ll make it, or tell you if I can’t.</p>
          <p className="request__many">Ten or more? <button type="button" className="tlink" onClick={many}>Tell me and I’ll plan it with you</button></p>
        </div>

        <Sketch onDrawn={setDrawn} />

        <div className="request__grid">
          <form className="request__form" onSubmit={(e) => e.preventDefault()}>
            <h2 className="h-section">Or type it out.</h2>
          <fieldset className="req__kinds">
            <legend>What kind of request is it?</legend>
            <div className="req__chips">
              {KINDS.map((k) => (
                <label key={k} className={`chip${f.kind === k ? ' chip--on' : ''}`}>
                  <input
                    type="radio"
                    name="kind"
                    className="sr-only"
                    value={k}
                    checked={f.kind === k}
                    onChange={() => setF((v) => ({ ...v, kind: k }))}
                  />
                  {k}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor="req-what">Tell me about it</label>
            <textarea
              id="req-what" value={f.what} onChange={set('what')} rows={5}
              placeholder="What is it, who’s it for, and what should it say or show? A rough idea is fine."
            />
          </div>
          <div className="req__row">
            <div className="field">
              <label htmlFor="req-qty">How many?</label>
              <input id="req-qty" ref={qty} value={f.qty} onChange={set('qty')} inputMode="numeric" placeholder="1" />
            </div>
            <div className="field">
              <label htmlFor="req-budget">Budget (optional)</label>
              <input id="req-budget" value={f.budget} onChange={set('budget')} inputMode="numeric" placeholder="Any amount" />
            </div>
          </div>

          {/* Two answers, two fields. One "Date and area" box got half-filled every
              time, and the rest had to be asked again on WhatsApp. */}
          <div className="req__row">
            <div className="field">
              <label htmlFor="req-date">Delivery date</label>
              <input id="req-date" type="date" value={f.when} onChange={set('when')} min={today()} />
            </div>
            <div className="field">
              <label htmlFor="req-area">Area in Pune</label>
              <input id="req-area" value={f.area} onChange={set('area')} autoComplete="address-level3" placeholder="e.g. Kothrud" />
            </div>
          </div>

          <div className="field">
            <label htmlFor="req-name">Your name (optional)</label>
            <input id="req-name" value={f.name} onChange={set('name')} autoComplete="name" placeholder="So I know who’s asking" />
          </div>

          </form>

          {/* exactly what will be sent, as it is being written */}
          <aside className="request__side">
            <p className="request__label">This is the message I’ll get</p>
            <p className="request__msg">{say}</p>
            <WaLink text={MSG.request({ kind: f.kind })} say={say}>Send request on WhatsApp</WaLink>
            <p className="field__hint">I read these myself, and I’ll reply with a price and a free design. Pune only for now.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
