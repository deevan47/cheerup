import './Reviews.css';
import { REVIEWS } from '../../data/reviews';
import { SITE } from '../../data/site';
import { useGift } from '../../lib/gift';
import { MSG } from '../../lib/whatsapp';
import WaLink from '../../components/WaLink';
import Slot, { hasPhoto } from '../../components/Slot';

// 33.png to 36.png = photos of delivered gifts, with the customer's permission.
const FRAMES = [33, 34, 35, 36];
// While all four are empty, they say this between them.
const EMPTY = ['Your', 'photo', 'goes', 'here'];
const WOOD = ['#B0693D', '#F3DCCC', '#8A3A17', '#DE8A57'];

/**
 * No invented reviews here, only empty frames, and the true number delivered. A photo the
 * visitor added on another page hangs in the first one, so they can see it up there.
 * Reviews is out of the nav until there are real ones (see routes.jsx).
 */
export default function Reviews() {
  const { photo } = useGift();
  const none = !FRAMES.some(hasPhoto);
  return (
    <section className="reviews tone-dark pour">
      <div className="wrap reviews__head">
        <h1 className="h-page">{REVIEWS.length ? 'Don’t take my word for it.' : 'No reviews yet.'}</h1>
        <div>
          <p className="lead">{REVIEWS.length ? 'What people said once it was in their hands.' : `I’ve delivered ${SITE.delivered} gifts, but I don’t have anybody’s photo to show you, and I’m not going to make one up. If one of them was yours, send me a picture and it goes up first.`}</p>
          <WaLink className="btn btn--light" text={MSG.review}>Send me your photo on WhatsApp</WaLink>
        </div>
      </div>
      <ul className="hang">
        {FRAMES.map((n, i) => (
          <li key={n} style={{ '--wood': WOOD[i] }}>
            <Slot n={n} className="hang__frame" sizes="(max-width: 700px) 46vw, 24vw">{none && i === 0 && photo ? <img src={photo.src} alt="Your photo, only on your screen" /> : <span>{none ? EMPTY[i] : ''}</span>}</Slot>
            <i aria-hidden="true" />
          </li>
        ))}
      </ul>
      {REVIEWS.length > 0 && (
        <div className="wrap said">
          {REVIEWS.map((r) => <figure key={r.q}><blockquote>“{r.q}”</blockquote><figcaption>{r.who}</figcaption></figure>)}
        </div>
      )}
    </section>
  );
}
