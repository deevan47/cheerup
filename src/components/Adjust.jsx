import { useEffect, useRef } from 'react';
import { useGift } from '../lib/gift';
import { PLACE, SIZE, gripOf, isMoved, takesPhoto, zoneOf } from '../art/zones';
import './Adjust.css';

/**
 * THE HANDLES ON THE VISITOR'S PHOTO. Lies exactly over an <Art>, and is only there once they
 * have added a photo.
 *
 *   one finger, or the mouse   moves it
 *   two fingers                pinch for the size, twist to turn it
 *   a corner                   the size
 *   the knob above it          turns it, and it catches at level. Under it, if there is no room above
 *   the arrow keys             move it, + and - size it
 *
 * `words` is whether the gift has words on it too, because that changes where the photo goes.
 */
export default function Adjust({ cat, opt, words, className = '' }) {
  const { photo, place, setPlace } = useGift();
  const root = useRef(null);
  const now = useRef(null);
  const hold = useRef({ kind: '', at: new Map(), from: null });
  const z = zoneOf(cat, opt);
  const on = Boolean(photo && z.photo);
  const g = on ? gripOf(z, photo, place, words) : null;
  now.current = { place, g };

  // Fingers are followed on the whole window, so a second one may land beside the photo.
  useEffect(() => {
    if (!on) return undefined;
    const h = hold.current;
    const again = () => { h.from = { place: now.current.place, p: [...h.at.values()], g: now.current.g }; };
    const centre = () => {
      const r = root.current.getBoundingClientRect();
      const { cx, cy } = h.from.g;
      return [r.left + (cx / 400) * r.width, r.top + (cy / 400) * r.height, r.width / 400];
    };
    const down = (e) => {
      const kind = e.target.closest?.('[data-grip]')?.dataset.grip;
      const mine = kind && root.current.contains(e.target);
      if (!mine && !h.at.size) return;
      if (h.at.size > 1) return;
      if (mine && !h.at.size) h.kind = kind;
      h.at.set(e.pointerId, [e.clientX, e.clientY]);
      again();
    };
    const move = (e) => {
      if (!h.at.has(e.pointerId)) return;
      h.at.set(e.pointerId, [e.clientX, e.clientY]);
      const { place: was, p: P0, g: g0 } = h.from;
      const P = [...h.at.values()];
      const [cx, cy, unit] = centre();
      let [dx, dy] = [P[0][0] - P0[0][0], P[0][1] - P0[0][1]];
      const next = { ...was };
      const angle = ([ax, ay], [bx, by]) => (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
      if (P.length > 1) {
        const gap = (q) => Math.max(20, Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]));
        next.s = was.s * (gap(P) / gap(P0));
        next.t = was.t + angle(P[0], P[1]) - angle(P0[0], P0[1]);
        dx = (P[0][0] + P[1][0] - P0[0][0] - P0[1][0]) / 2; dy = (P[0][1] + P[1][1] - P0[0][1] - P0[1][1]) / 2;
      } else if (h.kind === 'size') {
        const far = ([x, y]) => Math.max(8, Math.hypot(x - cx, y - cy));
        next.s = was.s * (far(P[0]) / far(P0[0]));
        dx = 0; dy = 0;
      } else if (h.kind === 'turn') {
        next.t = was.t + angle([cx, cy], P[0]) - angle([cx, cy], P0[0]);
        const flat = Math.round(next.t / 90) * 90;
        if (Math.abs(next.t - flat) < 5) next.t = flat;
        dx = 0; dy = 0;
      }
      // from the screen into the gift: undo its tilt, then its size
      const a = (-g0.rot * Math.PI) / 180;
      const k = unit * g0.scale;
      next.x = was.x + (dx * Math.cos(a) - dy * Math.sin(a)) / k / g0.box[2];
      next.y = was.y + (dx * Math.sin(a) + dy * Math.cos(a)) / k / g0.box[3];
      setPlace(next);
    };
    const up = (e) => { if (h.at.delete(e.pointerId)) again(); };
    // caught on the way in, because the box stops the event there so the stage under it stays still
    window.addEventListener('pointerdown', down, true);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => {
      h.at.clear();
      window.removeEventListener('pointerdown', down, true);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, [on, setPlace]);

  if (!on) return null;

  const keys = (e) => {
    const by = { ArrowLeft: { x: -0.03 }, ArrowRight: { x: 0.03 }, ArrowUp: { y: -0.03 }, ArrowDown: { y: 0.03 }, '+': { s: 1.06 }, '=': { s: 1.06 }, '-': { s: 1 / 1.06 } }[e.key];
    if (!by) return;
    e.preventDefault();
    setPlace((p) => ({ ...p, x: p.x + (by.x || 0), y: p.y + (by.y || 0), s: p.s * (by.s || 1) }));
  };

  return (
    <div className={`adjust ${className}`} ref={root}>
      <div
        className="adjust__box" data-grip="move" tabIndex={0} role="group" aria-label="Your photo on the gift. The arrow keys move it, plus and minus change its size."
        onKeyDown={keys} onPointerDown={(e) => { e.stopPropagation(); e.currentTarget.focus({ preventScroll: true }); }}
        style={{ left: `${(g.cx - g.w / 2) / 4}%`, top: `${(g.cy - g.h / 2) / 4}%`, width: `${g.w / 4}%`, height: `${g.h / 4}%`, transform: `rotate(${g.turn.toFixed(1)}deg)` }}
      >
        <i data-grip="size" /><i data-grip="size" /><i data-grip="size" /><i data-grip="size" /><b data-grip="turn" className={g.cy - g.h / 2 < 48 ? 'is-under' : undefined} />
      </div>
    </div>
  );
}

/** Size and turn, for a keyboard, a thumb, or anyone who would rather not drag. Only with a photo. */
export function Fit({ cat, opt, drag = false }) {
  const { photo, place, setPlace } = useGift();
  if (!photo) return null;
  if (cat && !takesPhoto(cat, opt)) return <p className="fit fit--no">This one only has room for words. Your photo shows on the others.</p>;
  const [lo, hi] = SIZE.map(Math.log2);
  const size = Math.log2(place.s);
  return (
    <div className="fit" role="group" aria-label="Your photo">
      <div className="fit__top">
        {drag ? <p><span>Drag your photo to move it.</span> <span>Pinch it to resize.</span></p> : <p>Make it bigger, or turn it.</p>}
        <button type="button" className="tlink" onClick={() => setPlace(PLACE)} disabled={!isMoved(place)}>Put it back</button>
      </div>
      <label><span>Size</span><input type="range" className="range" min={lo} max={hi} step={0.02} value={size} onChange={(e) => setPlace({ s: 2 ** Number(e.target.value) })} aria-valuetext={`${Math.round(place.s * 100)}%`} style={{ '--fill': `${((size - lo) / (hi - lo)) * 100}%` }} /></label>
      <label><span>Turn</span><input type="range" className="range" min={-180} max={180} step={1} value={Math.round(place.t)} onChange={(e) => { const t = Number(e.target.value); setPlace({ t: Math.abs(t) < 5 ? 0 : t }); }} aria-valuetext={`${Math.round(place.t)} degrees`} style={{ '--fill': `${((place.t + 180) / 360) * 100}%` }} /></label>
    </div>
  );
}
