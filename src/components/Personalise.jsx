import { useState } from 'react';
import { WORDS_MAX, useGift } from '../lib/gift';
import { C, colourWord, tintOf } from '../art/parts';
import { Fit } from './Adjust';
import './Personalise.css';

/** "Add a photo" as a plain button, for the order panel. It stays in the browser: see the note in lib/gift.jsx. */
export function PhotoButton({ className = 'btn btn--outline btn--sm', label = 'Add a photo', ...rest }) {
  const { photo, pickPhoto, clearPhoto, photoError } = useGift();
  return (
    <span className="photo-btn" {...rest}>
      <label className={className}>
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => { const f = e.target.files[0]; pickPhoto(f); e.target.value = ''; }}
        />
        <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2.5" y="4" width="15" height="12" rx="2" /><circle cx="7" cy="8.2" r="1.4" /><path d="M3 14l4-3.4 3 2.4 3.4-3.6 4 4" />
        </svg>
        {photo ? 'Change photo' : label}
      </label>
      {photo && <button type="button" className="tlink photo-btn__x" onClick={clearPhoto}>Remove</button>}
      {photoError && <span className="photo-btn__err" role="alert">{photoError}</span>}
    </span>
  );
}

const Cross = () => <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5.5 5.5l9 9M14.5 5.5l-9 9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;

/**
 * WHERE THEIR PHOTO GOES IN: an empty print with a plus in it, big enough to be the first
 * thing a new visitor sees. A tap opens their photos, and on a computer a photo can be
 * dropped on it. Once there is one it shows it, with a cross to take it off again.
 */
export function PhotoCard({ className = '', ...rest }) {
  const { photo, pickPhoto, clearPhoto, photoError } = useGift();
  const [over, setOver] = useState(false);
  return (
    <div
      className={`pola${over ? ' is-over' : ''}${photo ? ' is-full' : ''} ${className}`} {...rest}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); pickPhoto([...e.dataTransfer.files].find((f) => f.type.startsWith('image/'))); }}
    >
      <label>
        <input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files[0]; pickPhoto(f); e.target.value = ''; }} />
        <span className="pola__pic">
          {photo ? <img src={photo.src} alt="" /> : <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="24" /><path d="M24 13v22M13 24h22" /></svg>}
        </span>
        <span className="pola__say">{photo ? 'Change photo' : 'Add a photo'}</span>
      </label>
      {photo && <button type="button" className="x-btn pola__x" onClick={clearPhoto} aria-label="Take the photo off"><Cross /></button>}
      {photoError && <span className="pola__err" role="alert">{photoError}</span>}
    </div>
  );
}

/** WHERE THEIR WORDS GO IN: the tag that is tied to the gift. */
export function NameTag({ className = '', ...rest }) {
  const { words, setWords } = useGift();
  return (
    <label className={`nametag${words ? ' is-full' : ''} ${className}`} {...rest}>
      <span className="nametag__paper" aria-hidden="true" />
      <span className="nametag__in">
        <small>A name, or any words</small>
        <input
          value={words} placeholder="Type it here" onChange={(e) => setWords(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }}
          maxLength={WORDS_MAX} autoComplete="off" enterKeyHint="done"
        />
      </span>
    </label>
  );
}

/**
 * ONE BUTTON FOR EVERY COLOUR. It opens the phone's or the browser's own colour picker, and the
 * drop on it is filled with the colour the gift is in. `value` is that colour.
 */
export function ColourButton({ value, className = 'btn btn--outline btn--sm', ...rest }) {
  const { tint, setTint } = useGift();
  const paint = tintOf(value);
  return (
    <span className="hue" {...rest}>
      <label className={className}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.8c3.6 4.3 6.3 7.7 6.3 11.2a6.3 6.3 0 0 1-12.6 0c0-3.5 2.7-6.9 6.3-11.2z" fill={paint ? paint.base : C.white} stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" /></svg>
        <span aria-hidden="true">Any colour</span>
        <input type="color" aria-label={tint ? `Any colour. Now ${tint[0] === '#' ? colourWord(tint) : paint.name}` : 'Any colour'} value={(paint ? paint.base : C.accent).toLowerCase()} onChange={(e) => setTint(e.target.value)} />
      </label>
      {tint && <button type="button" className="x-btn" onClick={() => setTint('')} aria-label="Go back to the usual colour"><Cross /></button>}
    </span>
  );
}

/**
 * The same photo card, tag and colour button, for the Gifts page and each gift's own page.
 * They change every gift on it. The Home page hangs them around the gift (pages/home/Hero.jsx).
 */
export default function Personalise() {
  const { tint } = useGift();
  return (
    <div className="personalise">
      <PhotoCard />
      <div className="personalise__side">
        <NameTag />
        <ColourButton value={tint} />
      </div>
      <Fit />
      <p className="personalise__note"><b>It’s free to see, and all of it is your choice.</b> Your photo stays on your device until you send it to me.</p>
    </div>
  );
}
