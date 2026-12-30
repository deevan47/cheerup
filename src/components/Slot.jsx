import files from 'virtual:photos';
import { PHOTOS } from '../data/photos';
import './Slot.css';

export const hasPhoto = (n) => Boolean(files[n]);
const DEV = import.meta.env.DEV;

/**
 * A numbered photo space.
 *
 *   <Slot n={29} className="about__photo" />
 *
 * With images/29.png in place it shows the photo. Without it, it shows `children`,
 * what stands in for it. So the site is complete with no photos at all, and gets better with
 * each one. While you work on the site (npm run dev) an empty space also carries
 * its number and name, e.g. "1.png  Classic mug".
 *
 *   n         the photo number, from data/photos.js
 *   optional  the space has nothing else to show, so visitors do not see it until there is a photo
 *   sizes     how wide the photo is drawn, so phones download a small copy
 *   eager     load straight away (the first photo on a page only)
 */
export default function Slot({ n, children, className = '', optional = false, sizes = '(max-width: 700px) 92vw, 40vw', eager = false, style }) {
  const file = files[n];
  const info = PHOTOS[n] || { name: 'Photo', alt: '' };
  if (!file && optional && !DEV) return null;
  return (
    <div className={`slot ${file ? 'slot--photo' : 'slot--drawn'}${file && file.clear ? ' slot--clear' : ''} ${className}`} style={style} data-slot={n}>
      {file
        ? <img src={file.src} srcSet={file.srcSet} sizes={file.srcSet ? sizes : undefined} alt={info.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
        : children}
      {DEV && !file && (
        <span className={`slot__tag${children ? '' : ' slot__tag--big'}`}>
          <b>{n}.png</b> {info.name}{!children && <small>{info.shape}. Save it in the images folder.</small>}
        </span>
      )}
    </div>
  );
}
