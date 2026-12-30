import { useState } from 'react';
import { PHOTOS } from '../data/photos';
import { hasPhoto } from './Slot';

/**
 * YOUR CHECKLIST. Only exists in `npm run dev`; it is not in the published site.
 * Every photo number, what it is, where it shows, and whether it is there yet.
 */
export default function PhotoList() {
  const [open, setOpen] = useState(false);
  const [tags, setTags] = useState(true);
  const all = Object.entries(PHOTOS);
  const done = all.filter(([n]) => hasPhoto(n)).length;
  const toggleTags = () => { setTags(!tags); document.documentElement.classList.toggle('hide-tags', tags); };
  const btn = { font: '700 14px/1 var(--sans)', padding: '12px 16px', borderRadius: 99, border: 0, cursor: 'pointer', background: '#3F1809', color: '#FAF5EF' };
  return (
    <div className="photolist" style={{ position: 'fixed', left: 12, zIndex: 55, font: '15px/1.4 var(--sans)', color: '#3F1809' }}>
      {open && (
        <div style={{ width: 'min(420px, calc(100vw - 24px))', maxHeight: '65vh', overflow: 'auto', background: '#FFFDFA', borderRadius: 18, padding: 18, marginBottom: 10, boxShadow: '0 12px 40px rgba(63,24,9,.35)' }}>
          <p style={{ margin: '0 0 12px' }}>Save each photo in the <b>images</b> folder with its number as the name. It appears here by itself.</p>
          {all.map(([n, p]) => (
            <a key={n} href={p.page} style={{ display: 'grid', gridTemplateColumns: '64px 1fr auto', gap: 8, padding: '7px 0', borderTop: '1px solid #E6D6C7', color: 'inherit', textDecoration: 'none' }}>
              <b style={{ color: '#A8461E' }}>{n}.png</b><span>{p.name}</span><span>{hasPhoto(n) ? 'added' : 'to add'}</span>
            </a>
          ))}
        </div>
      )}
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="button" style={btn} onClick={() => setOpen(!open)}>Photos {done} of {all.length}</button>
        <button type="button" className="photolist__tags" style={{ ...btn, background: '#F3DCCC', color: '#3F1809' }} onClick={toggleTags}>{tags ? 'Hide' : 'Show'} numbers</button>
      </div>
    </div>
  );
}
