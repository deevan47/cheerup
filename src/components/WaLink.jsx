import { ChatIcon } from './icons';
import { wa } from '../lib/whatsapp';

/**
 * Every link that opens WhatsApp. It always carries the chat icon, so the label
 * never has to be the only clue that you are about to leave the site.
 *
 * TWO MESSAGES, ON PURPOSE.
 *   text   a general message with nothing personal in it. This is the real href.
 *   say    the full message, with names, dates or areas in it. Optional.
 *
 * Google Analytics records the address of every outside link that is clicked. A name
 * inside the href would be sent to Google with it, and the Privacy page promises that
 * no names are recorded. So `say` is only put together at the moment of the click.
 *
 * The labels are a fixed set. One action should not wear nine names ('Order this', on a gift, opens
 * the order panel and is not one of these: see OrderButton.jsx):
 *   'Order this on WhatsApp'     the gift at the top of the Home page, the bar that follows it on a phone, and the order panel's submit
 *   'Chat on WhatsApp'           header, every closing panel, and the sticky bar on every page but Home
 *   'I need it by then'          the last-minute slider on the Home page
 *   'Make the 51st'              under the tally on the Home page
 *   'Send on WhatsApp'           the first message on the Home page, Contact and Questions
 *   'Send request on WhatsApp'   the Request page's submit
 *   'Ask about this'             a question about one gift
 *   'Send me your photo on WhatsApp'   the Reviews page
 */
export default function WaLink({ text, say, children, className = 'btn btn--primary', ...rest }) {
  const open = say && say !== text
    ? (e) => { e.preventDefault(); window.open(wa(say), '_blank', 'noopener'); }
    : undefined;
  return (
    <a className={className} href={wa(text)} target="_blank" rel="noopener" onClick={open} {...rest}>
      <ChatIcon />
      <span>{children}</span>
    </a>
  );
}

/** The same thing as an underlined text link rather than a button. */
export const WaTextLink = ({ className = 'tlink', ...rest }) => <WaLink className={`wa-text ${className}`} {...rest} />;
