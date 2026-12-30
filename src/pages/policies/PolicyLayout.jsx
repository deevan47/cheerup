import './Policy.css';
import { POLICIES } from '../../routes';
import { SITE } from '../../data/site';

// Shared frame for every policy page. `short` is the whole policy in one breath, set big;
// the details follow. The link labels come from routes.jsx.
export default function PolicyLayout({ current, title, short, children }) {
  return (
    <section className="policy tone-cream pour">
      <div className="wrap policy__grid">
        <nav className="policy__nav" aria-label="Policies">
          {POLICIES.map((r) => <a key={r.key} href={r.path} aria-current={r.key === current ? 'page' : undefined}>{r.label}</a>)}
        </nav>
        <div>
          <h1 className="policy__title">{title}</h1>
          <p className="policy__short">{short}</p>
          <div className="policy__body">{children}</div>
          <p className="policy__date">Last updated {SITE.policiesUpdated}</p>
        </div>
      </div>
    </section>
  );
}
