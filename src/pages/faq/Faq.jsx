import { useEffect, useRef, useState } from 'react';
import './Faq.css';
import { FAQS } from '../../data/faqs';
import { MSG } from '../../lib/whatsapp';
import { reducedMotion } from '../../lib/motion';
import WaLink from '../../components/WaLink';
import Art from '../../art/Art';

/**
 * The questions, as the chat they would be. Tap one and it is "sent", and I answer.
 *
 * Underneath it is still <details>/<summary>, so it works with the keyboard, with a
 * screen reader and before the JavaScript loads. The last bubble is a real field: ask
 * something new and it opens in WhatsApp.
 */
export default function Faq() {
  const [open, setOpen] = useState(() => FAQS.map((f) => !!f.open));
  const [ask, setAsk] = useState('');
  // every question you open, once, warms the mug a little more
  const seen = useRef(new Set(FAQS.flatMap((f, i) => (f.open ? [i] : []))));
  const [warm, setWarm] = useState(seen.current.size / FAQS.length);
  const shown = useGlide(warm);

  return (
    <section className="faq tone-sand pour">
      <div className="wrap faq__grid">
        <div className="faq__intro">
          <h1 className="h-page">Go on, ask.</h1>
          <p className="lead">Tap a question to see my answer. If yours isn’t here, type it in the box at the end.</p>
          <figure className="faq__mug">
            <Art cat="mugs" opt="magic" reveal={shown} />
            <figcaption>{warm < 1 ? 'Each answer you open warms it up a bit.' : 'That’s all of them.'}</figcaption>
          </figure>
        </div>
        <div className="faq__chat">
          {FAQS.map((f, i) => (
            <details
              key={f.q}
              open={open[i]}
              /* Read .open here, not inside the updater below. React sets event.currentTarget
                 back to null once the handler returns, and a state updater runs later. */
              onToggle={(e) => {
                const isOpen = e.currentTarget.open;
                setOpen((o) => o.map((v, n) => (n === i ? isOpen : v)));
                if (isOpen) { seen.current.add(i); setWarm(seen.current.size / FAQS.length); }
              }}
            >
              <summary><span>{f.q}</span></summary>
              <div className="faq__a">
                <p>{f.a}</p>
                {f.link && <a className="tlink" href={f.link}>{f.linkLabel}</a>}
              </div>
            </details>
          ))}
          <form className="faq__ask" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="faq-ask">Something else?</label>
            <textarea id="faq-ask" rows={2} value={ask} onChange={(e) => setAsk(e.target.value)} placeholder="Type your question" />
            <WaLink text={MSG.order} say={ask.trim() ? `Hi Deevan, a question: ${ask.trim()}` : undefined}>Send on WhatsApp</WaLink>
          </form>
        </div>
      </div>
    </section>
  );
}

/** Follows a number smoothly instead of jumping to it. */
function useGlide(to) {
  const [v, setV] = useState(to);
  const now = useRef(to);
  useEffect(() => {
    if (reducedMotion()) { now.current = to; setV(to); return undefined; }
    let raf = 0;
    const step = () => {
      now.current += (to - now.current) * 0.09;
      if (Math.abs(to - now.current) < 0.003) now.current = to;
      setV(now.current);
      if (now.current !== to) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return v;
}
