import { useApp } from '../AppContext';
import { NAV, findRoute, href } from '../routes';
import { SITE } from '../data/site';
import { MSG } from '../lib/whatsapp';
import { Logo } from './Logo';
import WaLink from './WaLink';
import './Header.css';

/**
 * The header wears the colour of the page it is on, then turns cream once you have
 * scrolled past the top. The colour is `tone` in routes.jsx.
 *
 * Both layouts are always in the markup and CSS decides which one shows, so the
 * pre-rendered HTML is right at any screen width.
 */
export default function Header() {
  const { page, menu, setMenu, closeMenu, menuBtn, barUp } = useApp();
  const tone = barUp || menu ? 'cream' : findRoute(page).tone || 'cream';
  return (
    <header className={`site-header tone-${tone}`}>
      <div className="site-header__inner">
        <a href={href('home')} className="site-header__logo" aria-label={`${SITE.name}, back to home`}>
          <Logo variant="horiz-nt" />
        </a>
        <nav aria-label="Main" className="site-nav">
          {NAV.map((r) => (
            <a key={r.key} href={r.path} aria-current={here(page, r.key) ? 'page' : undefined}>{r.label}</a>
          ))}
        </nav>
        <WaLink className="btn btn--tone btn--sm site-header__cta" text={MSG.order}>Chat on WhatsApp</WaLink>
        <button
          ref={menuBtn}
          className="menu-toggle"
          onClick={() => (menu ? closeMenu() : setMenu(true))}
          aria-expanded={menu}
          aria-controls="mobile-menu"
        >
          {menu ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}

// A gift's own page (/gifts/mugs) counts as being on Gifts.
export const here = (page, key) => page === key || (key === 'products' && page.startsWith('gift-'));
