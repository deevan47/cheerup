import { useState } from 'react';
import { href } from '../../routes';
import { useApp } from '../../AppContext';
import { MSG } from '../../lib/whatsapp';
import { SITE } from '../../data/site';
import WaLink from '../../components/WaLink';
import deevan from '../../real/deevan.webp';

// The choices in the boxes. Each `who` also picks a person in "Who do you want to cheer up?", further down
// (the number is their place in data/people.js).
const WHO = [['my mum', 0], ['my dad', 1], ['my partner', 2], ['my best friend', 3], ['a friend', 3], ['my brother', 4], ['my sister', 4], ['a colleague', 5], ['my teacher', 6]];
const WHY = ['their birthday', 'our anniversary', 'a farewell', 'a wedding', 'a festival', 'no reason, really'];
const WHEN = ['by tomorrow', 'by the weekend', 'next week', 'today, if you can', 'whenever'];

const THEN = [
  ['I reply with a design', 'It’s free, and you can change it as many times as you like.'],
  ['You say yes and pay 70%', 'That’s when it goes to print.'],
  ['I bring it over', 'Within 24 hours, anywhere in Pune. You pay the other 30% at the door.'],
];

/**
 * YOUR FIRST MESSAGE. The whole order is one WhatsApp message, so here it is, already
 * written, with the words that change left for the visitor to pick. Read down the card it is
 * exactly what gets sent. The boxes are one straight column, all the same width.
 */
export default function Order() {
  const { setPerson } = useApp();
  const [f, setF] = useState({ who: WHO[0][0], why: WHY[0], when: WHEN[0], love: '' });
  const put = (k, v) => setF((was) => ({ ...was, [k]: v }));
  const who = (v) => { put('who', v); setPerson(WHO.find(([w]) => w === v)[1]); };
  const love = f.love.trim();

  return (
    <section className="order tone-cream pour">
      <div className="wrap">
        <div className="order__top">
          <div className="order__head">
            <h2 className="h-section">You order by texting me.</h2>
            <p>This is your first message. Change anything in the boxes, then send it.</p>
          </div>

          <div className="chat" data-own-send>
            <div className="chat__who">
              <img src={deevan} width="60" height="60" alt="" loading="lazy" decoding="async" />
              <div><b>{SITE.name}</b><span>That’s me, {SITE.founderName}</span></div>
            </div>
            <div className="chat__msg">
              <p>Hi Deevan! I need a gift</p>
              <Pick say="for" label="Who is it for?" value={f.who} of={WHO.map(([w]) => w)} onPick={who} />
              <Pick say="It’s for" label="What is it for?" value={f.why} of={WHY} onPick={(v) => put('why', v)} />
              <Pick say="I need it" label="When do you need it?" value={f.when} of={WHEN} onPick={(v) => put('when', v)} />
              <label>
                <span>They love</span>
                <textarea
                  className="box box--type" rows={1} aria-label="What do they love?" value={f.love} placeholder="chai and cricket" autoComplete="off" enterKeyHint="done"
                  onChange={(e) => put('love', e.target.value.replace(/\n/g, ' ').slice(0, 60))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); } }}
                />
              </label>
            </div>
            <WaLink className="btn btn--light" text={MSG.order} say={MSG.first({ ...f, love })}>Send on WhatsApp</WaLink>
          </div>
        </div>

        <ol className="order__then">
          {THEN.map(([h, p]) => <li key={h}><h3 className="h-small">{h}</h3><p>{p}</p></li>)}
        </ol>
        <a className="tlink tap" href={href('how')}>See all seven steps</a>
      </div>
    </section>
  );
}

/** One line of the message: the words that stay on the left, the ones they pick on the right. */
function Pick({ say, label, value, of, onPick }) {
  return (
    <label>
      <span>{say}</span>
      <select className="box" aria-label={label} value={value} onChange={(e) => onPick(e.target.value)}>{of.map((o) => <option key={o}>{o}</option>)}</select>
    </label>
  );
}
