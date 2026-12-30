import { useApp } from '../AppContext';
import { NAV, POLICIES, href } from '../routes';
import { SITE } from '../data/site';
import { MSG, wa } from '../lib/whatsapp';
import { Logo } from './Logo';
import WaLink from './WaLink';
import './Footer.css';

/** The last word on every page, then the links. Contact is already all about messaging me. */
export default function Footer() {
  const { page } = useApp();
  return (
    <footer className="site-footer tone-ink">
      {page !== 'contact' && (
        <div className="closing">
          <h2 className="closing__line">So, who’s it for?</h2>
          <div className="closing__do">
            <p>Tell me three things about them and I’ll send you a design. It’s free, and you only pay if you like it.</p>
            <WaLink className="btn btn--light" text={MSG.suggest}>Chat on WhatsApp</WaLink>
          </div>
        </div>
      )}
      <div className="site-footer__grid">
        <div>
          <a href={href('home')} className="site-footer__logo" aria-label={`${SITE.name}, back to home`}>
            <Logo variant="stack" label={`${SITE.name}, ${SITE.tagline}`} />
          </a>
          <p className="site-footer__where">Made and delivered in {SITE.city}</p>
        </div>
        <nav aria-label="Footer" className="site-footer__col">
          <span className="site-footer__head">Pages</span>
          {NAV.map((r) => <a key={r.key} href={r.path}>{r.label}</a>)}
        </nav>
        <nav aria-label="Policies" className="site-footer__col">
          <span className="site-footer__head">Policies</span>
          {POLICIES.map((r) => <a key={r.key} href={r.path}>{r.label}</a>)}
        </nav>
        <nav aria-label="Contact" className="site-footer__col">
          <span className="site-footer__head">Talk to me</span>
          <a href={wa(MSG.order)} target="_blank" rel="noopener">WhatsApp {SITE.phoneDisplay}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={`https://www.instagram.com/${SITE.instagram}/`} target="_blank" rel="noopener">Instagram @{SITE.instagram}</a>
        </nav>
      </div>
      <div className="site-footer__legal">© {SITE.year} {SITE.name}. {SITE.tagline}.</div>
    </footer>
  );
}
