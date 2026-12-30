import { useEffect, useRef } from 'react';
import { reducedMotion, intro } from '../../lib/motion';
import { nth } from '../../lib/when';
import { MSG } from '../../lib/whatsapp';
import { SITE } from '../../data/site';
import Slot, { hasPhoto } from '../../components/Slot';
import Snaps from '../../components/Snaps';
import Tally from '../../components/Tally';
import WaLink from '../../components/WaLink';

// Photos of real ones, by number (data/photos.js). Customers' photos, 33 to 36, go first
// once there are any.
const REAL = [24, 16, 20, 11, 9];
const THEIRS = [33, 34, 35, 36];

/**
 * After the mug: the logo, a few gifts that really exist, and how many have been delivered
 * (`delivered` in data/site.js), counted by hand.
 */
export default function Smile() {
  const n = SITE.delivered;
  const count = useRef(null);
  const theirs = THEIRS.filter(hasPhoto);

  // the strokes are drawn once, one after another, when they come into view
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      count.current.querySelectorAll('.tally path').forEach((p, i) => p.animate(
        [{ strokeDasharray: '1 2', strokeDashoffset: 1, opacity: 0 }, { opacity: 1, offset: 0.05 }, { strokeDasharray: '1 2', strokeDashoffset: 0, opacity: 1 }],
        { duration: 190, delay: i * 38, easing: 'ease-out', fill: 'backwards' }
      ));
    }, { threshold: 0.35 });
    io.observe(count.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="smile tone-cream pour under">
      <div className="smile__logo" data-logo="1"><HomeLogo /></div>
      <p className="smile__text">That quiet second after they open it, when they realise it was made for them? That’s the bit I do this for.</p>

      <Snaps of={[...theirs, ...REAL].slice(0, 5)}>
        {theirs.length ? 'Gifts I’ve made, photographed by the people who got them.' : 'These are photos of real ones, with my logo where your design would go.'}
      </Snaps>

      <div className="count" ref={count}>
        <Tally n={n} />
        <div className="count__next">
          <h2 className="h-section">{n} delivered so far.</h2>
          <WaLink text={MSG.order}>Make the {nth(n + 1)}</WaLink>
        </div>
      </div>
      {/* 30.png = Someone opening their gift. Hidden from visitors until it is added. */}
      <Slot n={30} optional className="smile__photo cut" sizes="(max-width: 700px) 92vw, 1100px" />
    </section>
  );
}

// The animated logo: smile draws in via a mask, eyes drop on top, tagline fades in. See lib/motion.js (intro).
// LOCKED: shapes, colours and the animation. Do not touch.
function HomeLogo() {
  return (
    <svg className="home-logo" viewBox="0 0 800 480" onMouseEnter={() => intro(true)} role="img" aria-label="Cheer Up, Smile Delivered">
      <defs>
        <mask id="cu-draw" maskUnits="userSpaceOnUse" x="-20" y="-20" width="840" height="400">
          <path
            data-draw="1" transform="translate(-140 -155)"
            d="M308 296 L290 258 L255 246 L205 262 L176 320 L205 382 L262 390 L300 382 L345 410 L440 466 L520 482 L600 469 L690 420 L745 355 L768 290 L792 246 L822 266 L818 315 L816 360 L840 403 L878 396 L898 345 L906 285 L910 228"
            fill="none" stroke="#fff" strokeWidth="86" strokeLinecap="round" strokeLinejoin="round"
            pathLength="1" strokeDasharray="1 2" strokeDashoffset="0"
          />
        </mask>
      </defs>
      <use href="#g-smile" width="800" height="355" mask="url(#cu-draw)" />
      <use data-eyes="1" href="#g-eyes" width="800" height="355" style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }} />
      <use data-tag="1" href="#g-tag" x="62.5" y="400" width="675" height="78" />
    </svg>
  );
}
