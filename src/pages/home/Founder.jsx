import { SITE } from '../../data/site';
import { href } from '../../routes';
import Slot from '../../components/Slot';

export default function Founder() {
  return (
    <section className="founder tone-accent pour under">
      <div className="wrap founder__in">
        {/* images/29.jpg = Deevan (your portrait). The same photo is used on My story. */}
        <Slot n={29} className="founder__photo" sizes="(max-width: 900px) 92vw, 40vw" />
        <div className="founder__text">
          <h2 className="h-section">You’ll be talking to me, {SITE.founderName}.</h2>
          <p className="lead">I run {SITE.name}. I read your message, design the gift, check it by hand and bring it to the door. If something’s wrong with it, that’s on me and I’ll fix it.</p>
          <a className="btn btn--tone" href={href('about')}>Meet the whole team</a>
        </div>
      </div>
    </section>
  );
}
