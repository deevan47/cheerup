// FAQ page. `link` + `linkLabel` are optional (a link shown under the answer).
// `open: true` renders that answer already expanded.
//
// Payment is first and open on purpose: it is the thing people most want to know
// and the one answer that used to need a click to find.
import { SITE } from './site';

export const FAQS = [
  { q: 'How does payment work?', a: 'You pay 70% once you’re happy with the design and 30% when it reaches the door. There’s no checkout on this site. We sort it out on WhatsApp.', open: true },
  // Only while prices are off (`showPrices` in data/site.js).
  ...(SITE.showPrices ? [] : [{ q: 'What does it cost?', a: 'It depends on the gift and what goes on it. I send you the price with your free design, so you know both before you pay anything.' }]),
  { q: 'Can I send my own photo or idea?', a: 'Yes, please do. Send it on WhatsApp and I’ll make a free design with it.' },
  { q: 'How fast will it reach them?', a: 'Within 24 hours of you saying yes to the design. I only deliver in Pune for now.', link: '/delivery', linkLabel: 'Delivery' },
  { q: 'I forgot. It’s their birthday tomorrow.', a: 'Message me now, not after lunch. 24 hours from your yes is the longest I take, so tomorrow is usually fine. If I can’t make it, I’ll tell you before you pay.' },
  { q: 'What if I don’t know what to gift?', a: 'Tell me who it’s for, the occasion and three things they like. I’ll suggest something.' },
  { q: 'What happens to my photos?', a: 'They’re used for your gift and nothing else. Once it’s delivered, they’re deleted from my phone, my files and our chat.', link: '/privacy', linkLabel: 'Privacy' },
  { q: 'Can I cancel?', a: 'Yes, until it goes to print, and you get everything back. After that I can’t, because nobody else could use it.', link: '/refunds', linkLabel: 'Cancellation & refunds' },
];
