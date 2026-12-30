import { SITE } from '../data/site';

export const wa = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

// Pre-filled WhatsApp messages. Edit the wording here.
//
// Any message that carries something the visitor typed goes to <WaLink say={...}>, never `text`: see components/WaLink.jsx.
const lines = (...l) => l.filter(Boolean).join('\n');

export const MSG = {
  order: 'Hi Deevan, I’d like to order a personalised gift.',
  // the gift at the top of the Home page, as it stands there. The last line of a T-shirt or a phone
  // case is left open: WhatsApp puts the cursor at the end, so they only have to type the answer.
  made: (f) => lines(
    `Hi Deevan, I’d like to order this: ${f.cat}, ${f.n}. Please send me the free design and the price.`,
    f.words && `Words: ${f.words}`,
    f.colour && `Colour: ${f.colour}`,
    f.photo && `I’ll send the photo here.${f.place ? ` On the preview I ${f.place}.` : ''}`,
    f.cat === 'Clothing' && 'Size: ',
    f.cat === 'Phone cases' && 'Phone: ',
  ),
  need: (when) => `Hi Deevan, I need a gift by ${when || 'tomorrow'}. Can you make it?`,
  // the sentence they filled in on the Home page
  first: (f) => `Hi Deevan! I need a gift for ${f.who}. It’s for ${f.why} and I need it ${f.when}.${f.love ? ` They love ${f.love}.` : ''}`,
  suggest: 'Hi Deevan, can you help me pick a gift? Three things about them: ',
  review: 'Hi Deevan, here’s a photo of the gift you made. You can put it on the website.',
  question: (variant, cat) => `Hi Deevan, quick question about the ${variant} (${cat}).`,
  which: (cat) => `Hi Deevan, I’m looking at your ${cat.toLowerCase()}. Which one would you suggest?`,
  request: (f) => lines(
    `Hi Deevan, I have a request${f.name ? ` (I’m ${f.name})` : ''}.`,
    `Type: ${f.kind}`,
    f.what && `What I’m thinking: ${f.what}`,
    f.qty && `How many: ${f.qty}`,
    f.budget && `Budget: ${f.budget}`,
    f.when && `Delivery date: ${f.when}`,
    f.area && `Area in Pune: ${f.area}`,
  ),
  sheet: (item, f) => lines(
    `Hi Deevan, I’d like to order: ${item.cat}, ${item.n}.`,
    f.who && `For: ${f.who}`,
    f.what && `On it: ${f.what}`,
    f.colour && `Colour: ${f.colour}`,
    f.photo && `I’ll send the photo here.${f.place ? ` On the preview I ${f.place}.` : ''}`,
    f.phone && `Phone: ${f.phone}`,
    f.size && `Size: ${f.size}`,
    f.when && `Delivery date: ${f.when}`,
    f.area && `Area in Pune: ${f.area}`,
  ),
};
