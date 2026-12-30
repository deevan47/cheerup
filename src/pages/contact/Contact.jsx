import { useEffect, useRef, useState } from 'react';
import './Contact.css';
import { SITE } from '../../data/site';
import { href } from '../../routes';
import { MSG, wa } from '../../lib/whatsapp';
import { Eye, Logo } from '../../components/Logo';
import WaLink from '../../components/WaLink';

/** A postcard. Write on it, and "posting" it opens WhatsApp with what you wrote. */
export default function Contact() {
  const [text, setText] = useState('');
  const [from, setFrom] = useState('');
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copyNumber = () => {
    const done = () => {
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    };
    navigator.clipboard?.writeText(SITE.phoneCopy).then(done, () => {});
  };

  const say = text.trim() || from.trim()
    ? [`Hi ${SITE.founderName},`, text.trim(), from.trim() && `From ${from.trim()}`].filter(Boolean).join('\n')
    : undefined;

  return (
    <section className="contact tone-brand pour">
      <div className="wrap">
        <h1 className="h-page">Drop me a line.</h1>
        <div className="postcard tone-cream">
          <div className="postcard__write">
            <label htmlFor="pc-text">Dear {SITE.founderName},</label>
            <textarea id="pc-text" value={text} onChange={(e) => setText(e.target.value)} rows={5} placeholder="My best friend turns 21 on Friday and I have no idea what to do." />
            <div className="postcard__from"><label htmlFor="pc-from">From</label><input id="pc-from" value={from} onChange={(e) => setFrom(e.target.value)} autoComplete="given-name" placeholder="your name" /></div>
          </div>
          <div className="postcard__to">
            <div className="postcard__stamps" aria-hidden="true">
              <svg className="postmark" viewBox="0 0 160 90"><g fill="none" stroke="currentColor" strokeWidth="3"><circle cx="45" cy="45" r="38" /><circle cx="45" cy="45" r="27" /><path d="M88 26q10-8 20 0t20 0 20 0M90 40q10-8 20 0t20 0 20 0M90 54q10-8 20 0t20 0 20 0M88 68q10-8 20 0t20 0 20 0" /></g><text x="45" y="50" textAnchor="middle" fontSize="15" fontWeight="700" fill="currentColor">PUNE</text></svg>
              <span className="stamp"><Logo variant="stack" /></span>
            </div>
            <address>
              <span>{SITE.founderName}</span>
              <span>Cheer Up, {SITE.city}</span>
              <a href={wa(MSG.order)} target="_blank" rel="noopener">{SITE.phoneDisplay}</a>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </address>
            <WaLink text={MSG.order} say={say}>Send on WhatsApp</WaLink>
          </div>
        </div>
        <div className="contact__foot">
          <p><Eye /> Every message comes to my own phone.</p>
          <button type="button" className="tlink tap" onClick={copyNumber}>{copied ? 'Copied' : 'Copy my number'}</button>
          <p>Photos you send are yours alone, and deleted after delivery. <a className="tlink" href={href('privacy')}>Privacy</a></p>
        </div>
      </div>
    </section>
  );
}
