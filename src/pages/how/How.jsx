import './How.css';
import { STEPS } from '../../data/steps';
import { useGift } from '../../lib/gift';
import Slot from '../../components/Slot';
import Art from '../../art/Art';
import Door from './Door';

// Photos that go beside a step, by step number. Hidden from visitors until added.
//   31.png = Checking a gift by hand     32.png = Handing it over at the door
const PHOTO = { 5: 31, 6: 32 };

/** The logo's smile, filled as far as you have paid. */
const Paid = ({ part, children }) => (
  <svg className="art paid" viewBox="0 0 400 400">
    <g fill="none" strokeWidth="38" strokeLinecap="round"><path d="M52 168Q200 372 348 168" stroke="var(--white)" /><path d="M52 168Q200 372 348 168" stroke="var(--accent)" pathLength="100" strokeDasharray={part === 100 ? undefined : `${part} 200`} /></g>
    <text x="200" y="178" textAnchor="middle" fontSize="92" fill="var(--brand)">{children}</text>
  </svg>
);

// What stands in the empty lane beside each step: the same mug, from a photo to a doorstep.
const ART = [
  () => <Art cat="polaroids" opt="small" on="sand" />,
  () => <Art cat="mugs" opt="classic" say="Chai first" tint="white" />,
  (made) => <Art cat="mugs" opt="classic" {...made} />,
  () => <Paid part={70}>70%</Paid>,
  (made) => <><Art cat="mugs" opt="classic" {...made} /><Lens /></>,
  (made) => <Art cat="cube" opt="box" tint={made.tint} />,
  () => <Paid part={100}>Paid</Paid>,
];
const Lens = () => (
  <svg className="lens" viewBox="0 0 200 200"><path d="M128 128l50 50" stroke="#3F1809" strokeWidth="19" strokeLinecap="round" /><circle cx="82" cy="82" r="62" fill="#fff" fillOpacity=".3" stroke="#6E2B10" strokeWidth="13" /><path d="M42 74q7-28 32-34" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" /></svg>
);

/**
 * The seven steps, laid out like the chat they happen in: yours on the right, mine on
 * the left. Anyone can see at a glance that four of the seven are theirs, and short.
 */
export default function How() {
  const { words, tint } = useGift();
  return (
    <>
      <section className="how tone-ink pour">
        <div className="wrap how__grid">
          <div>
            <h1 className="h-page">What happens after you text me.</h1>
            <p className="lead">There are seven steps. Four are yours, and they all happen on WhatsApp. You don’t pay anything until you’ve seen the design and like it.</p>
          </div>
          <Door />
        </div>
      </section>

      <section className="lanes tone-sand pour under">
        <div className="wrap">
          <div className="lanes__key" aria-hidden="true"><span>What I do</span><span>What you do</span></div>
          <ol>
            {STEPS.map(([t, d, yours], i) => (
              <li key={t} className={yours ? 'is-yours' : 'is-mine'} data-reveal="1">
                <span className="lanes__no" aria-hidden="true">{i + 1}</span>
                <span className="lanes__art" aria-hidden="true">{ART[i]({ say: words.trim() || 'But first, chai', tint: tint || 'accent' })}</span>
                <div className="lanes__bubble">
                  <h2>{t}<span className="sr-only"> ({yours ? 'you' : 'me'})</span></h2>
                  <p>{d}</p>
                </div>
                {PHOTO[i + 1] && <Slot n={PHOTO[i + 1]} optional className="lanes__photo cut" sizes="(max-width: 700px) 92vw, 46vw" />}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
