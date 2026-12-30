// The imperative animation: the logo draw-in, the sweep between pages, and things
// that arrive as you scroll to them. Components only carry a data-attribute.
const EASE = 'cubic-bezier(.2,.7,.2,1)';
let io = null;
let blinking = false;

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Slide a set of elements in, one after another (used when a choice changes). */
export function rise(selector, stagger = 0) {
  if (reducedMotion()) return;
  document.querySelectorAll(selector).forEach((el, i) =>
    el.animate(
      [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }],
      { duration: 480, delay: i * stagger, easing: EASE, fill: 'backwards' }
    )
  );
}

/** A little jump, one after another. The gifts do it when something on them changes. */
export function hop(els, height = 16) {
  if (reducedMotion()) return;
  [...els].forEach((el, i) => el.animate(
    [
      { transform: 'none' },
      { transform: `translateY(-${height}px) rotate(${i % 2 ? 1.6 : -1.6}deg) scale(1.02, 1.03)`, offset: 0.38 },
      { transform: 'translateY(0) scale(1.03, .965)', offset: 0.72 },
      { transform: 'none' },
    ],
    { duration: 430, delay: i * 38, easing: 'ease-out' }
  ));
}

/* ── The sweep between pages ──────────────────────────────────────────────── */
// The element is a tall panel whose top and bottom edges bow like the logo's smile.
export function wipeIn(el, tone) {
  el.className = `wipe tone-${tone} is-on`;
  return el.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-115vh)' }], { duration: 340, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' }).finished.catch(() => {});
}
export function wipeOut(el) {
  const a = el.animate([{ transform: 'translateY(-115vh)' }, { transform: 'translateY(-245vh)' }], { duration: 420, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' });
  a.finished.then(() => { el.className = 'wipe'; el.getAnimations().forEach((x) => x.cancel()); }).catch(() => {});
}

/* ── The logo ─────────────────────────────────────────────────────────────── */
/** The smile draws from the C to the U, then the eyes settle on top. hover = quicker replay. */
export function intro(hover) {
  if (reducedMotion() || (hover && blinking)) return;
  const path = document.querySelector('[data-draw]');
  const eyes = document.querySelector('[data-eyes]');
  const tag = document.querySelector('[data-tag]');
  if (!path || !eyes) return;
  blinking = true;
  const k = hover ? 0.62 : 1;
  const lead = hover ? 0 : 250;
  path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
    duration: 1500 * k, delay: lead, easing: 'cubic-bezier(.55,.1,.35,1)', fill: 'backwards',
  });
  const e = eyes.animate(
    [
      { opacity: 0, transform: 'translateY(-60px)' },
      { opacity: 1, transform: 'translateY(6px)', offset: 0.6 },
      { opacity: 1, transform: 'translateY(0)' },
    ],
    { duration: 700 * (hover ? 0.8 : 1), delay: lead + 1400 * k, easing: EASE, fill: 'backwards' }
  );
  e.onfinish = () => { blinking = false; };
  if (tag && !hover) {
    tag.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
      { duration: 600, delay: 2150, easing: EASE, fill: 'backwards' });
  }
}

/* ── Arrivals ─────────────────────────────────────────────────────────────── */
/** Runs after every page change. [data-logo] draws itself; [data-reveal] slides in. */
export function enter() {
  if (io) io.disconnect();
  blinking = false;
  if (reducedMotion()) return;
  io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      io.unobserve(el);
      el.style.opacity = '';
      if (el.hasAttribute('data-logo')) { intro(false); return; }
      el.animate([{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], { duration: 620, easing: EASE });
    }),
    { rootMargin: '0px 0px -12% 0px' }
  );
  const vh = window.innerHeight;
  document.querySelectorAll('[data-reveal], [data-logo]').forEach((el) => {
    if (el.getBoundingClientRect().top > vh * 0.9) { el.style.opacity = '0'; io.observe(el); }
  });
}

export function stopObserving() { if (io) io.disconnect(); }
