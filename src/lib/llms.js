// llms.txt: the shop in plain text, for AI assistants (ChatGPT, Claude, Perplexity and so on)
// that somebody asks about Cheer Up. It lives at https://cheerup.in/llms.txt.
//
// Written by scripts/prerender.mjs at every build, out of the same data the pages use, so it
// can never say something the site does not. The shape (a title, a summary, facts, then lists
// of links) is the one at https://llmstxt.org.
import { SHELF_ORDER, catPath, smallLine } from '../data/products';
import { ROUTES, findRoute } from '../routes';
import { SITE } from '../data/site';
import { ORIGIN } from './head';

const url = (path) => `${ORIGIN}${path === '/' ? '/' : `${path}/`}`;
const page = (key, about) => { const r = findRoute(key); return `- [${r.label}](${url(r.path)}): ${about || r.description}`; };
// frames come in ten sizes, which reads better as a range than as ten names
const styles = (c) => (c.control === 'slider'
  ? `${smallLine(c)}, from ${c.options[0].size} to ${c.options[c.options.length - 1].size} inches.`
  : c.options.length === 1 ? `${c.line} ${c.options[0].d}` : `${smallLine(c)}: ${c.options.map((o) => o.n).join(', ')}.`);

export function llmsTxt() {
  return `# ${SITE.name}

> ${SITE.name} (${ORIGIN.replace('https://', '')}) makes personalised gifts to order in ${SITE.city}, India, and delivers them across the city within 24 hours of the customer approving the design. The customer chooses the gift, the colour, the words and the photo. The design is free to see before paying anything.

- Run by ${SITE.founderName}, one person, who answers the messages, designs each gift, checks it by hand and delivers it. ${SITE.delivered} gifts delivered so far.
- Also searched for as: ${SITE.alternateNames.join(', ')}.
- ${SHELF_ORDER.length} kinds of gift: ${SHELF_ORDER.map((c) => c.name.toLowerCase()).join(', ')}. Anything that is not on the list can be requested.
- Delivers in ${SITE.city} only.
- How to order: message ${SITE.phoneDisplay} on WhatsApp (https://wa.me/${SITE.whatsapp}). There is no checkout on the website.
- Payment: 70% after approving the design, 30% on delivery.
${SITE.showPrices ? '' : '- Prices are not listed on the website. The price is sent together with the free design, before any payment.\n'}- Cancelling is free until the gift goes to print. A gift that arrives damaged or different from the approved design is reprinted or refunded if reported within 24 hours with a photo.
- Customers’ photos are used only for their gift and deleted after delivery.

## Gifts

- [All gifts](${url(findRoute('products').path)}): every kind of gift, with a preview of your own words, photo and colour on each one.
${SHELF_ORDER.map((c) => `- [${c.name}](${url(catPath(c))}): ${styles(c)}`).join('\n')}

## Ordering

${['how', 'request', 'faq', 'shipping', 'refund'].map((k) => page(k)).join('\n')}

## About

${page('about')}
${page('contact')}
- [Instagram](https://www.instagram.com/${SITE.instagram}/): @${SITE.instagram}

## Optional

${ROUTES.filter((r) => ['privacy', 'terms'].includes(r.key)).map((r) => page(r.key)).join('\n')}
`;
}
