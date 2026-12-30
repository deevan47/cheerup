import { useEffect, useRef, useState } from 'react';
import tee from '../../real/tee.webp';
import mug from '../../real/mug.webp';
import phone from '../../real/case-soft.webp';
import pillow from '../../real/soon/pillow-square.webp';

const W = 1000;
const H = 760;
const PENS = [['Brown', '#3F1809'], ['Orange', '#A8461E'], ['Peach', '#DE8A57']];
// What you are drawing on: a blank one, and where it lies on the pad. [picture, x, y, w, h]
const ON = {
  'A T-shirt': [tee, 184, 26, 632, 708],
  'A mug': [mug, 160, 60, 631, 640],
  'A phone case': [phone, 329, 30, 341, 700],
  'A pillow': [pillow, 80, -40, 840, 840],
  Paper: null,
};

/**
 * THE SKETCHPAD. A drawing says more about a half-formed idea than a form does.
 *
 * You draw on the blank gift itself, and its folds and shine stay on top of the ink.
 *
 * Strokes are kept as lists of points and redrawn, which is what makes undo work and
 * keeps the lines sharp at any size. A web link cannot attach a picture to WhatsApp, so
 * on phones "Send the sketch" opens the phone's own share sheet with the picture in it;
 * on a computer it saves the file, to be dropped into the chat.
 */
export default function Sketch({ onDrawn }) {
  const canvas = useRef(null);
  const strokes = useRef([]);
  const live = useRef(null);
  const blank = useRef({});   // the pictures, once they have loaded
  const [count, setCount] = useState(0);
  const [pen, setPen] = useState(0);
  const [on, setOn] = useState('A T-shirt');
  const [note, setNote] = useState('');

  const paint = (paper = false) => {
    const c = canvas.current;
    const g = c.getContext('2d');
    const k = c.width / W;
    g.setTransform(k, 0, 0, k, 0, 0);
    g.clearRect(0, 0, W, H);
    if (paper) { g.fillStyle = '#FFFDFA'; g.fillRect(0, 0, W, H); }
    g.lineCap = 'round';
    g.lineJoin = 'round';
    if (ON[on] && blank.current[on]) {
      const [, x, y, w, h] = ON[on];
      g.save();
      g.shadowColor = 'rgba(63, 24, 9, .28)'; g.shadowBlur = 26 * k; g.shadowOffsetY = 12 * k;
      g.drawImage(blank.current[on], x, y, w, h);
      g.restore();
    }
    g.globalCompositeOperation = 'multiply';
    strokes.current.forEach((s) => {
      g.strokeStyle = s.colour;
      g.fillStyle = s.colour;
      g.lineWidth = 9;
      const [p0, ...rest] = s.points;
      if (!rest.length) { g.beginPath(); g.arc(p0[0], p0[1], 5, 0, 7); g.fill(); return; }
      g.beginPath();
      g.moveTo(...p0);
      s.points.forEach((p, i) => {
        const n = s.points[i + 1];
        if (n) g.quadraticCurveTo(p[0], p[1], (p[0] + n[0]) / 2, (p[1] + n[1]) / 2);
        else g.lineTo(...p);
      });
      g.stroke();
    });
    g.globalCompositeOperation = 'source-over';
  };
  const paintRef = useRef(paint);
  paintRef.current = paint;

  // match the canvas to the screen's real pixels, and redraw when anything changes
  useEffect(() => {
    const c = canvas.current;
    const size = () => {
      const w = Math.round(c.clientWidth * Math.min(2, window.devicePixelRatio || 1));
      if (w && c.width !== w) { c.width = w; c.height = Math.round((w * H) / W); }
      paintRef.current();
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (!ON[on] || blank.current[on]) return undefined;
    const img = new Image();
    let fresh = true;
    img.onload = () => { blank.current[on] = img; if (fresh) paintRef.current(); };
    [img.src] = ON[on];
    return () => { fresh = false; };
  }, [on]);
  useEffect(() => { paint(); onDrawn(count > 0 ? on : null); }, [on, count]);   // eslint-disable-line react-hooks/exhaustive-deps

  const at = (e) => {
    const r = canvas.current.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
  };
  const down = (e) => {
    if (e.button) return;
    canvas.current.setPointerCapture(e.pointerId);
    live.current = { colour: PENS[pen][1], points: [at(e)] };
    strokes.current.push(live.current);
    setNote('');
    paint();
  };
  const move = (e) => {
    if (!live.current) return;
    const all = e.nativeEvent.getCoalescedEvents?.() || [];
    (all.length ? all : [e]).forEach((x) => live.current.points.push(at(x)));
    paint();
  };
  const up = () => { if (live.current) { live.current = null; setCount(strokes.current.length); } };
  const undo = () => { strokes.current.pop(); setCount(strokes.current.length); };
  const clear = () => { strokes.current = []; setCount(0); };

  const send = async () => {
    paint(true);
    const blob = await new Promise((r) => { canvas.current.toBlob(r, 'image/png'); });
    paint();
    const file = new File([blob], 'my-gift-idea.png', { type: 'image/png' });
    if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file], text: 'Hi Deevan, can you make this?' }); } catch { /* they closed it */ }
      return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    setNote('Saved as my-gift-idea.png. Drop it into our chat.');
  };

  return (
    <div className="sketch">
      <div className="sketch__bar">
        <div role="group" aria-label="Draw on" className="sketch__on">
          {Object.keys(ON).map((k) => <button key={k} type="button" className="chip" aria-pressed={on === k} onClick={() => setOn(k)}>{k}</button>)}
        </div>
      </div>
      <div className="sketch__paper">
        <canvas
          ref={canvas} role="img" aria-label="Sketchpad. Draw with a mouse or finger, or describe your idea in the form instead."
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        />
        {count === 0 && <p className={`sketch__hint${on === 'A phone case' ? ' is-low' : ''}`} aria-hidden="true">Draw here</p>}
      </div>
      <div className="sketch__tools">
        <div role="group" aria-label="Pen colour" className="sketch__pens">
          {PENS.map(([label, c], i) => <button key={c} type="button" aria-label={label} aria-pressed={pen === i} style={{ background: c }} onClick={() => setPen(i)} />)}
        </div>
        <button type="button" className="tlink tap" onClick={undo} disabled={!count}>Undo</button>
        <button type="button" className="tlink tap" onClick={clear} disabled={!count}>Start again</button>
        <button type="button" className="btn btn--tone btn--sm" onClick={send} disabled={!count}>Send the sketch</button>
      </div>
      <p className="sketch__note" aria-live="polite">{note}</p>
    </div>
  );
}
