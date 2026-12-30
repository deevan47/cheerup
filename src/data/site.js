// Business details used across the whole site. Change them here once.
export const SITE = {
  name: 'Cheer Up',
  tagline: 'Smile Delivered',
  // Other ways people search for the shop. Google uses these to match them to cheerup.in.
  alternateNames: ['CheerUp', 'Cheer Up Pune', 'cheerup.in'],
  whatsapp: '919505969670',            // country code + number, digits only (used for wa.me links)
  phoneDisplay: '+91 9505 9696 70',    // the one way the number is written, everywhere
  phoneCopy: '9505969670',             // what the "Copy number" button puts on the clipboard
  email: 'cheerup.smiled@gmail.com',
  instagram: 'cheerup_smiled',         // username only, no @
  city: 'Pune',
  founderName: 'Deevan',
  delivered: 50,                       // how many gifts you have delivered. Raise it whenever you like: Home, My story and Reviews use it
  year: 2026,
  // Bing's code for proving cheerup.in is yours: the 32 letters and numbers after content= in the
  // tag Bing shows you. Only needed if you do not import the site from Google. See seo/HOW-TO.md.
  bingCode: '',
  // PRICES. false hides every price on the site and in what Google reads. The figures stay
  // in data/products.js: check them there, then change this to true and they all come back.
  showPrices: false,
  policiesUpdated: 'October 2026',
  // OWNER TO SUPPLY, then delete this comment:
  //   legalName   the trading or legal name the Terms page contracts under
  //   jurisdiction the city whose courts settle a dispute (see pages/policies/Terms.jsx)
  //   deliveryCharge  the real figure for the Delivery page, or 'free'
  legalName: null,
  jurisdiction: null,
  deliveryCharge: null,
};
