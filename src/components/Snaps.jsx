import files from 'virtual:photos';
import { PHOTOS } from '../data/photos';
import './Snaps.css';

/**
 * REAL ONES. Photos of gifts that exist, taken by hand, by their numbers in the images/ folder.
 * A number with no photo yet is simply left out, and with none at all nothing is shown.
 */
export default function Snaps({ of, children }) {
  const have = of.filter((n) => files[n]);
  if (!have.length) return null;
  return (
    <figure className="snaps">
      <ul>
        {have.map((n) => (
          <li key={n}><img src={files[n].src} srcSet={files[n].srcSet} sizes="(max-width: 700px) 40vw, 18vw" alt={PHOTOS[n].alt} loading="lazy" decoding="async" /></li>
        ))}
      </ul>
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}
