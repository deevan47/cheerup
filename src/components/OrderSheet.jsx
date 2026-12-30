import { useEffect, useRef, useState } from 'react';
import { useApp } from '../AppContext';
import { MSG } from '../lib/whatsapp';
import { WORDS_MAX, useGift } from '../lib/gift';
import { tintOf } from '../art/parts';
import Art from '../art/Art';
import { findCat, sayOf } from '../data/products';
import { ColourButton, PhotoButton } from './Personalise';
import Adjust, { Fit } from './Adjust';
import { placeWords } from '../art/zones';
import WaLink from './WaLink';
import './OrderSheet.css';

/**
 * The order panel: "Order this" on any gift opens it. The gift is at the top and changes as you type.
 * Everything in it is optional, and the button that orders stays in sight at the bottom.
 *
 * It renders only while it is open. It used to sit in the DOM on all twelve pages
 * with an empty <h2>, so every page's heading outline ended with a blank heading
 * and the closed panel's fields were still reachable by Tab.
 *
 * While open it is a real modal: focus moves to the title, Tab cycles inside it,
 * Escape closes it (handled in App.jsx) and focus returns to the button that
 * opened it.
 */
const BLANK = { rel: '', what: '', when: '', area: '', phone: '', size: '' };

export default function OrderSheet() {
  const { sheet, setSheet, sheetOpener } = useApp();
  const { words, setWords, tint, photo, place } = useGift();   // the same gift as everywhere else on the site
  const [form, setForm] = useState(BLANK);
  const panel = useRef(null);
  const title = useRef(null);

  const open = !!sheet;

  // focus in on open, and back to the trigger on close
  useEffect(() => {
    if (!open) {
      if (sheetOpener.current) { sheetOpener.current.focus(); sheetOpener.current = null; }
      return;
    }
    setForm({ ...BLANK, rel: sheet.who || '' });   // a fresh panel per product
    if (title.current) title.current.focus();
  }, [open, sheetOpener]);

  // keep Tab inside the panel while it is open
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Tab' || !panel.current) return;
      const stops = panel.current.querySelectorAll('a[href], button, input, textarea, select, [tabindex="0"]');
      if (!stops.length) return;
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;

  // the value is read now, not inside the updater: see the note in pages/faq/Faq.jsx
  const set = (k) => (e) => { const { value } = e.target; setForm((f) => ({ ...f, [k]: value })); };
  const close = () => setSheet(null);
  const cat = findCat(sheet.catId);
  const style = (id) => setSheet({ ...sheet, optId: id, n: cat.options.find((o) => o.id === id).n });

  const what = [words.trim() && `“${words.trim()}”`, form.what].filter(Boolean).join('. ');
  const colour = tint && tintOf(tint).name.toLowerCase();

  return (
    <>
      <div className="sheet-backdrop" onClick={close} />
      <aside ref={panel} className="sheet tone-cream" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
        <div className="sheet__show tone-accent">
          <div className="sheet__gift">
            <Art cat={sheet.catId} opt={sheet.optId} on="accent" place={photo ? place : undefined} />
            <Adjust cat={sheet.catId} opt={sheet.optId} words={Boolean(words.trim())} />
          </div>
          <button type="button" className="btn btn--tone btn--sm sheet__close" onClick={close}>Close</button>
        </div>
        <div className="sheet__form">
          <h2 id="sheet-title" ref={title} tabIndex={-1} className="sheet__title">{sheet.n}</h2>
          <p className="sheet__hint">Fill in what you know and skip the rest. I’ll ask you on WhatsApp.</p>

          {cat.options.length > 1 && (
            <div className="field">
              <label htmlFor="sheet-style">{cat.pick}</label>
              <select id="sheet-style" className="box" value={sheet.optId} onChange={(e) => style(e.target.value)}>{cat.options.map((o) => <option key={o.id} value={o.id}>{o.n}</option>)}</select>
            </div>
          )}
          <div className="field">
            <label htmlFor="sheet-words">What should it say?</label>
            <input id="sheet-words" value={words} onChange={(e) => setWords(e.target.value)} maxLength={WORDS_MAX} autoComplete="off" placeholder={sayOf(sheet.catId, sheet.optId)} />
          </div>
          <div className="sheet__look">
            <PhotoButton label="See it with your photo" />
            <ColourButton value={tint} />
            <Fit cat={sheet.catId} opt={sheet.optId} drag />
          </div>
          {sheet.catId === 'cases' && (
            <div className="field">
              <label htmlFor="sheet-phone">Which phone is it for?</label>
              <input id="sheet-phone" value={form.phone} onChange={set('phone')} autoComplete="off" placeholder="The model, or “not sure, I’ll find out”" />
            </div>
          )}
          {sheet.catId === 'clothing' && (
            <div className="field">
              <label htmlFor="sheet-size">What size?</label>
              <input id="sheet-size" value={form.size} onChange={set('size')} autoComplete="off" placeholder="M, or “same as me”" />
            </div>
          )}
          <div className="field">
            <label htmlFor="sheet-rel">Who’s it for?</label>
            <input id="sheet-rel" value={form.rel} onChange={set('rel')} autoComplete="off" placeholder="My mum" />
          </div>
          <div className="field">
            <label htmlFor="sheet-what">Anything else I should know?</label>
            <textarea id="sheet-what" value={form.what} onChange={set('what')} rows={2} placeholder="A line, a date, a joke. Or “surprise me”" />
          </div>
          <div className="sheet__row">
            <div className="field">
              <label htmlFor="sheet-date">Delivery date</label>
              <input id="sheet-date" type="date" value={form.when} onChange={set('when')} min={new Date().toISOString().slice(0, 10)} />
            </div>
            <div className="field">
              <label htmlFor="sheet-area">Area in Pune</label>
              <input id="sheet-area" value={form.area} onChange={set('area')} autoComplete="address-level3" placeholder="Kothrud" />
            </div>
          </div>
          <p className="sheet__note">Nothing to pay now. This is only a rough preview: I’ll design the real one and send it to you free, with the price. Send me the photos in the chat, and I’ll delete them after delivery.</p>
          <div className="sheet__foot">
            <WaLink className="btn btn--primary sheet__send" text={MSG.sheet(sheet, {})} say={MSG.sheet(sheet, { ...form, who: form.rel, what, colour, photo: Boolean(photo), place: placeWords(place) })}>Order this on WhatsApp</WaLink>
          </div>
        </div>
      </aside>
    </>
  );
}
