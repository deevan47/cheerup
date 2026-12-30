import { useApp } from '../AppContext';
import { NAV } from '../routes';
import { MSG } from '../lib/whatsapp';
import WaLink from './WaLink';
import { here } from './Header';
import './MobileMenu.css';

/**
 * Starts at the header's real bottom edge, which App.jsx measures into --hdr-bottom.
 * App.jsx also marks the page behind it inert while it is open and hands focus to
 * the first link, so Tab cannot wander behind the menu.
 */
export default function MobileMenu() {
  const { page, menu, setMenu } = useApp();
  return (
    <div id="mobile-menu" className={`mobile-menu tone-cream${menu ? ' is-open' : ''}`}>
      <nav aria-label="Mobile">
        {NAV.map((r) => (
          <a key={r.key} href={r.path} aria-current={here(page, r.key) ? 'page' : undefined} onClick={() => setMenu(false)}>{r.label}</a>
        ))}
      </nav>
      <WaLink className="btn btn--primary mobile-menu__cta" text={MSG.order}>Chat on WhatsApp</WaLink>
    </div>
  );
}
