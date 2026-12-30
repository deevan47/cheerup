// The WhatsApp message for the gift at the top of the Home page: what is on the screen, and
// only what the visitor chose. The example's words, colour and photo are never in it.
import { findCat, findOption } from '../data/products';
import { tintOf } from '../art/parts';
import { placeWords } from '../art/zones';
import { MSG } from './whatsapp';

export const orderText = ({ made, words, tint, photo, place }) => MSG.made({
  cat: findCat(made.cat).name, n: findOption(made.cat, made.opt).n,
  words: words.trim(), colour: tint && tintOf(tint).name.toLowerCase(), photo: Boolean(photo), place: placeWords(place),
});
