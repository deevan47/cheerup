import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { reducedMotion } from '../../lib/motion';
import { catHref } from '../../routes';
import Art from '../../art/Art';
import { Steam } from '../../art/gifts';

const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const clamp = (n) => Math.max(0, Math.min(1, n));
const span = (p, a, b) => clamp((p - a) / (b - a));

/**
 * THE QUIET SECOND. What the business actually sells, told by scrolling.
 *
 * A magic mug sits in the dark. As you scroll, chai pours in, what you put on it comes
 * through, and the light spreads until the room is warm. Scroll back and it empties.
 *
 * The page is only made tall enough to scroll through once the script is running.
 * Without it, or with reduced motion, the last frame is shown with all four lines.
 */
export default function Pause() {
  const box = useRef(null);
  const [live, setLive] = useState(false);
  const [p, setP] = useState(1);

  useIsoLayout(() => {
    if (reducedMotion()) return undefined;
    setLive(true);
    let raf = 0;
    const read = () => {
      raf = 0;
      if (!box.current) return;
      const r = box.current.getBoundingClientRect();
      const next = clamp(-r.top / (r.height - window.innerHeight));
      // whole percents: enough to look smooth, few enough to stay cheap
      setP((was) => (Math.abs(was - next) < 0.004 ? was : Math.round(next * 250) / 250));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);

  const pour = span(p, 0.2, 0.3) - span(p, 0.6, 0.66);
  const reveal = span(p, 0.3, 0.66);
  const light = span(p, 0.6, 0.8);
  const beat = p < 0.2 ? 0 : p < 0.42 ? 1 : p < 0.7 ? 2 : 3;
  const LINES = [
    'They open it.',
    'They go quiet.',
    'They look again.',
    'Then they call you.',
  ];

  return (
    <section ref={box} className={`pause tone-ink pour${live ? ' is-live' : ''}`} style={{ '--light': light, '--pour': Math.max(0, pour) }}>
      <div className="pause__stage">
        <div className="pause__sun" />
        <div className="pause__mug">
          <span className="pause__pour" aria-hidden="true" />
          <Art cat="mugs" opt="magic" reveal={reveal} />
          <svg className="pause__steam" viewBox="0 0 400 120" aria-hidden="true"><Steam x={235} y={112} fill="#A8461E" /></svg>
        </div>
        <h2 className={`pause__lines${beat === 3 ? ' is-warm' : ''}`}>
          {LINES.map((l, i) => <span key={i} className={i === beat ? 'is-on' : i < beat ? 'is-gone' : ''}>{l} </span>)}
        </h2>
        <p className={`pause__what${beat === 3 ? ' is-on' : ''}`}>This is the magic mug. It stays black until you pour something hot in, then your photo or your words show up. <a className="tlink" href={catHref('mugs')} tabIndex={beat === 3 ? undefined : -1}>See the mugs</a></p>
      </div>
    </section>
  );
}
