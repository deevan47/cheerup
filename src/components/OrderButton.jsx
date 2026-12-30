import { useApp } from '../AppContext';

/**
 * 'Order this', on any gift anywhere on the site. It opens the order panel right there, with
 * that gift in it, so nobody has to go to another page first.
 *   cat   a kind of gift from data/products.js
 *   opt   the style that is showing. They can still change it in the panel
 *   who   who it is for, if the page already knows: 'My mum'
 */
export default function OrderButton({ cat, opt = cat.options[0], who = '', className = 'btn btn--primary btn--sm', children = 'Order this' }) {
  const { setSheet, sheetOpener } = useApp();
  return (
    <button
      type="button" className={className} aria-label={`${children}: ${cat.options.length > 1 ? cat.name : opt.n}`}
      onClick={(e) => {
        sheetOpener.current = e.currentTarget;   // so closing the panel hands focus back
        setSheet({ cat: cat.name, n: opt.n, catId: cat.id, optId: opt.id, who });
      }}
    >
      {children}
    </button>
  );
}
