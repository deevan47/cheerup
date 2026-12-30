import './About.css';
import { SITE } from '../../data/site';
import { MSG } from '../../lib/whatsapp';
import Slot from '../../components/Slot';
import Snaps from '../../components/Snaps';
import WaLink from '../../components/WaLink';
import deevan from '../../real/deevan.webp';

// The team. Every line is true: see CHEERUP-EXPLAINED.md. [the job, who does it]
const me = SITE.founderName;
const TEAM = [
  ['Answers your messages', me],
  ['Finds the right gift', me],
  ['Designs it', me],
  ['Changes it again', me],
  ['Prints it', 'A printer in Pune'],
  ['Checks it by hand', me],
  ['Brings it to the door', me],
  ['Handles complaints', `Also ${me}`],
];

export default function About() {
  return (
    <>
      <section className="tone-accent pour"><div className="wrap about">
        <div className="about__text">
          <h1 className="h-page">Hi, I’m {me}.</h1>
          <p className="lead">I make personalised gifts in Pune. You tell me about somebody, I design something for them, and I bring it to the door.</p>
          <p className="lead">I’ve delivered {SITE.delivered} so far. It’s priced so students can afford it.</p>
        </div>
        {/* images/29.jpg = Deevan (your portrait) */}
        <Slot n={29} eager className="about__photo" sizes="(max-width: 900px) 80vw, 40vw" />
      </div></section>

      <section className="team tone-cream pour under">
        <div className="wrap">
          <h2 className="h-section">Meet the whole team.</h2>
          <ul>
            {TEAM.map(([what, who]) => (
              <li key={what}>
                <span className="team__what">{what}</span>
                <span className="team__who">{who}{who.includes(me) && <img src={deevan} width="96" height="96" alt="" loading="lazy" />}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="made tone-sand pour under">
        <div className="wrap">
          <Snaps of={[16, 24, 11, 20, 10]}>Some of the real ones. The logo is mine, the rest is up to you.</Snaps>
        </div>
      </section>

      <section className="small tone-brand pour under">
        <div className="wrap">
          <p className="h-section">It’s just me, so you always know who to ask.</p>
          <div className="small__grid">
            <p>Before anything leaves, I hold it next to the design you approved. If it isn’t right, I don’t send it.</p>
            <p>If you have no idea what to get them, that’s fine. Tell me about them and I’ll suggest something.</p>
          </div>
          <WaLink className="btn btn--light" text={MSG.order}>Chat on WhatsApp</WaLink>
        </div>
      </section>
    </>
  );
}
