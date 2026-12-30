// One component per gift, in a 400x400 box. Every one of them is a real, blank thing with
// the visitor's words, photo and colour printed on it.
//
//   src/real/        cut out of the owner's own product photos, with the old print taken off
//   src/real/soon/   shaded blanks, for the gifts that have not been photographed yet
//
// Each takes:
//   z       where things go on it: see zones.js
//   say     the words on it. '' when the photo has it to itself
//   usual   the words it carries when there is nothing else, for the gifts that need some
//   photo   the visitor's photo ({ src, r }, r being width / height), or null
//   place   how they have sized, moved and turned it
//   paint   what tintOf() in parts.jsx gives, or null for the gift's usual colours
//   opt     which style it is ('magic', 'heart', ...), the option id in data/products.js
//   on      the tone it stands on, when the page says so
//   k       a prefix that keeps ids unique on the page
import { C, Ground, HEART, Pic, Printed, Say, tintOf } from './parts';
import { photoBox } from './zones';
import mug from '../real/mug.webp';
import mugIn from '../real/mug-in.webp';
import mugInside from '../real/mug-in-m.webp';
import magicMug from '../real/magic.webp';
import magicPanel from '../real/magic-print.webp';
import tee from '../real/tee.webp';
import caseSoft from '../real/case-soft.webp';
import caseHard from '../real/case-hard.webp';
import heartKey from '../real/heart.webp';
import paper from '../real/polaroid.webp';
import glassPaper from '../real/glass.webp';
import sheet from '../real/sheet.webp';
import mugHeart from '../real/soon/mug-heart.webp';
import polo from '../real/soon/polo.webp';
import hoodie from '../real/soon/hoodie.webp';
import pillowSquare from '../real/soon/pillow-square.webp';
import pillowHeart from '../real/soon/pillow-heart.webp';
import frame from '../real/soon/frame.webp';
import mat from '../real/soon/mat.webp';
import mirror from '../real/soon/mirror.webp';
import cutHeart from '../real/soon/cut-heart.webp';
import cutSquare from '../real/soon/cut-square.webp';
import cutCircle from '../real/soon/cut-circle.webp';
import violin from '../real/soon/violin.webp';

const ALL = { x: 0, y: 0, w: 400, h: 400 };
const isWhite = (paint) => !paint || paint.base === C.white;

/** Words in a box of zones.js: [x, y, w, h]. */
const Words = ({ box: [x, y, w, h], children, ...p }) => <Say x={x + w / 2} y={y + h / 2} w={w} h={h} {...p}>{children}</Say>;

/**
 * The photo and the words, each where zones.js says it goes.
 *   shape   what the photo is cut to. Left out, it is the edge of its window or of the ink
 *   dip     how much a mug bends both
 *   words   whether to leave room for words that are drawn elsewhere
 */
function Put({ z, say, words = Boolean(say), photo, place, fill, k, shape, dip = 0 }) {
  const at = photo && z.photo && photoBox(z, photo, place, words);
  const [x, y, w, h] = z.area || (at ? at.box : z.words || z.photo);
  return (
    <>
      {at && (
        <>
          <clipPath id={`${k}p`}>{shape || (dip ? <path d={`M${x} ${y}Q${x + w / 2} ${y + dip * 2} ${x + w} ${y}V${y + h - dip}Q${x + w / 2} ${y + h + dip} ${x} ${y + h - dip}Z`} /> : <rect x={x} y={y} width={w} height={h} />)}</clipPath>
          <Pic photo={photo} at={at} turn={place.t} clip={`${k}p`} dip={dip} k={k} />
        </>
      )}
      {say && <Words box={at ? z.text : z.words} max={z.max[at ? 1 : 0]} fill={fill} bend={dip} k={k}>{say}</Words>}
    </>
  );
}

/** A sheet of paper laid over something drawn, so it is not perfectly flat and even. */
const Paper = ({ x, y, w, h, o = 1 }) => <image href={sheet} x={x} y={y} width={w} height={h} opacity={o} preserveAspectRatio="xMidYMid slice" style={{ mixBlendMode: 'multiply' }} />;

/** The orange my own sample prints are in, top to bottom. */
const Orange = ({ k }) => <linearGradient id={`${k}o`} x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stopColor="#D8740F" /><stop offset="1" stopColor="#B9430F" /></linearGradient>;

/* ── Mugs ─────────────────────────────────────────────────────────────────── */

export function Mug(p) {
  const { z, say, photo, place, paint, opt, k } = p;
  if (opt === 'magic') return <MagicMug {...p} />;
  const box = { x: 56, y: 72, w: 268, h: 272 };
  const print = { z, say, photo, place, k, dip: 8 };
  if (opt === 'colour') {
    return (
      <>
        <Ground cx={226} cy={338} rx={112} />
        <g className="rattle">
          <Printed src={mugIn} {...box} k={k} over={<Tinted src={mugInside} {...box} k={`${k}i`} fill={isWhite(paint) ? '#F2691A' : paint.base} />}>
            <Put {...print} fill={C.brand} />
          </Printed>
        </g>
      </>
    );
  }
  return (
    <>
      <Ground cx={226} cy={338} rx={112} />
      <g className="rattle">
        <Printed src={opt === 'heart' ? mugHeart : mug} {...(opt === 'heart' ? ALL : box)} k={k} paint={paint}>
          <Put {...print} fill={paint ? paint.on : C.brand} />
        </Printed>
        {!isWhite(paint) && <path d="M152 140Q149 220 154 300" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity=".2" />}
      </g>
    </>
  );
}

/** Black until something hot goes in. `reveal` is how far up the picture has come. */
function MagicMug({ z, say, photo, place, k, reveal = 1 }) {
  const box = { x: 44, y: 72, w: 291.7, h: 272 };
  const line = 334 - reveal * 196;
  const cold = Math.max(0, 1 - reveal * 9);
  return (
    <>
      <defs><clipPath id={`${k}r`}><path d={`M90 ${line}q34-12 68 0t68 0 68 0 68 0V360H90Z`} /></clipPath></defs>
      <Ground cx={228} cy={338} rx={118} />
      <g className="rattle">
        <image href={magicMug} x={box.x} y={box.y} width={box.w} height={box.h} />
        {cold > 0 && <ellipse cx="235" cy="96" rx="92" ry="20" fill="#0b0807" opacity={cold.toFixed(2)} />}
        {reveal > 0 && (
          <g clipPath={`url(#${k}r)`}>
            <Printed src={magicPanel} {...box} k={k}><Put z={z} say={say} photo={photo} place={place} k={k} fill={C.brand} dip={6} /></Printed>
          </g>
        )}
      </g>
    </>
  );
}

/** Tea: a small, wide cup, not a tall mug. */
export function TeaCup({ z, say, photo, place, paint, k }) {
  return (
    <>
      <Ground cx={222} cy={338} rx={120} />
      <g className="rattle">
        <Printed src={mug} x={48} y={148} w={288} h={196} k={k} paint={paint} stretch>
          <Put z={z} say={say} photo={photo} place={place} k={k} fill={paint ? paint.on : C.brand} dip={7} />
        </Printed>
      </g>
      <Steam x={239} y={136} />
    </>
  );
}

export const Steam = ({ x, y, fill = C.cream }) => (
  <g className="steam" fill="none" stroke={fill} strokeWidth="7" strokeLinecap="round">
    <path d={`M${x - 34} ${y}q-13-17 0-33t0-33`} />
    <path d={`M${x} ${y - 6}q-13-17 0-33t0-33`} />
    <path d={`M${x + 34} ${y}q-13-17 0-33t0-33`} />
  </g>
);

/** One part of a gift in one colour: `src` is that part, on nothing. */
const Tinted = ({ src, x, y, w, h, k, fill }) => (
  <>
    <mask id={`${k}m`} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h} style={{ maskType: 'alpha' }}><image href={src} x={x} y={y} width={w} height={h} /></mask>
    <rect x={x} y={y} width={w} height={h} fill={fill} mask={`url(#${k}m)`} />
  </>
);

/* ── Frames ───────────────────────────────────────────────────────────────── */

export function Frame({ z, say, photo, place, paint, on, k }) {
  const wood = paint || tintOf(on === 'brand' || on === 'accent' ? C.sand : '#B0693D');
  return (
    <g className="swing">
      <g className="frame__wire"><path d="M200 26L132 66M200 26l68 40" stroke={C.ink} strokeWidth="2" opacity=".6" /><circle cx="200" cy="26" r="4.5" fill={C.ink} /></g>
      <rect x="84" y="72" width="244" height="290" rx="3" fill={C.ink} opacity=".12" /><rect x="80" y="66" width="244" height="290" rx="3" fill={C.ink} opacity=".16" />
      <rect x="98" y="82" width="204" height="250" fill={C.white} />
      <Printed src={mat} {...ALL} k={`${k}a`}>
        {!photo && <rect x="122" y="106" width="156" height="172" fill={C.brand} />}
        <Put z={z} say={say} photo={photo} place={place} k={k} fill={photo ? C.ink : C.cream} />
      </Printed>
      <Printed src={frame} {...ALL} k={k} paint={wood} />
    </g>
  );
}

export function Glass({ z, say, photo, place, paint, k }) {
  const [x, y, w, h] = [138, 44, 124, 264];
  return (
    <>
      <Ground cy={340} rx={104} />
      <g className="rattle">
        {/* the glass: a pane, its lit edge, and four studs */}
        <path d="M118 24H282V326H118Z" fill="#fff" opacity=".34" /><path d="M282 24l7 5v302l-7-5zM118 326l7 5h164l-7-5z" fill="#CFE0DA" opacity=".85" />
        <Printed src={glassPaper} x={x} y={y} w={w} h={h} k={k}>
          {!isWhite(paint) && <rect x={x} y={y} width={w} height={h} fill={paint.base} />}
          <Put z={z} say={say} photo={photo} place={place} k={k} fill={paint ? paint.on : C.brand} />
        </Printed>
        <path d="M206 24h40L150 326h-32v-26ZM262 24h12L176 326h-12Z" fill="#fff" opacity=".17" />
        <path d="M118 24H282V326H118Z" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="1.6" />
        {[[129, 35], [271, 35], [129, 315], [271, 315]].map(([a, b]) => (
          <g key={`${a}${b}`}><circle cx={a} cy={b + 1.4} r="6.4" fill={C.ink} opacity=".3" /><circle cx={a} cy={b} r="6" fill="#B9B4AE" /><circle cx={a - 1.3} cy={b - 1.6} r="3.4" fill="#F4F1EC" /></g>
        ))}
      </g>
    </>
  );
}

export function Mirror({ z, say, photo, place, paint, k, lit = 0.5 }) {
  return (
    <>
      <defs>
        <clipPath id={`${k}g`}><circle cx="200" cy="176" r="126" /></clipPath>
        <clipPath id={`${k}l`}><path className="lit" d={`M${400 - lit * 400} 30H420V340H${324 - lit * 400}Z`} /></clipPath>
        <linearGradient id={`${k}s`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F7F3EE" /><stop offset=".45" stopColor="#D9D2CA" /><stop offset=".62" stopColor="#F1ECE6" /><stop offset="1" stopColor="#BDB4AA" /></linearGradient>
        <radialGradient id={`${k}w`}><stop offset=".78" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#FFE9CF" stopOpacity=".85" /></radialGradient>
      </defs>
      <Ground cy={344} rx={92} />
      <g clipPath={`url(#${k}g)`}>
        <rect x="60" y="40" width="280" height="272" fill={`url(#${k}s)`} />
        <path d="M60 190L190 40h34L70 230ZM60 260L254 40h12L72 270Z" fill="#fff" opacity=".6" />
        <g clipPath={`url(#${k}l)`}>
          {!photo && <rect x="60" y="40" width="280" height="272" fill={C.brand} />}
          {photo && say && <Put z={z} photo={photo} place={place} k={k} />}
          {photo && say && <path d="M60 224H340V310H60Z" fill={C.ink} opacity=".55" />}
          <Put z={photo && say ? { ...z, photo: null, words: z.text, max: [36] } : z} say={say} photo={photo} place={place} k={`${k}2`} fill={C.white} />
          <circle cx="200" cy="176" r="126" fill={`url(#${k}w)`} />
        </g>
      </g>
      <Printed src={mirror} {...ALL} k={k} paint={paint || tintOf('#C9824F')} />
    </>
  );
}

/* ── Polaroids, magnets, keychains ────────────────────────────────────────── */

/** A Polaroid, on the paper of a real one. x, y, w place it; r tilts it. With no photo it is one of my samples. */
function Print({ x, y, w, r = 0, z, photo, place, say, paint, k, n = '' }) {
  const h = w * 1.408;
  const win = { x: x + w * 0.066, y: y + h * 0.046, width: w * 0.868, height: h * 0.775 };
  const spot = z || { fill: true, photo: Object.values(win) };
  return (
    <g transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`} style={{ isolation: 'isolate' }}>
      <rect x={x + 4} y={y + 7} width={w} height={h} rx="2" fill={C.ink} opacity=".13" /><rect x={x + 2} y={y + 3} width={w} height={h} rx="2" fill={C.ink} opacity=".15" />
      <rect x={x} y={y} width={w} height={h} rx="1.5" fill={paint ? paint.base : '#fff'} />
      {!photo && <rect {...win} fill={`url(#${k}o)`} />}
      {!photo && !say && <use href="#g-mark" x={x + w * 0.2} y={y + h * 0.32} width={w * 0.6} height={w * 0.27} color={C.cream} />}
      <Put z={spot} say={say} photo={photo} place={place} k={`${k}${n}`} fill={!photo ? C.cream : paint ? paint.on : C.ink} />
      <image href={paper} x={x} y={y} width={w} height={h} preserveAspectRatio="none" style={{ mixBlendMode: 'multiply' }} />
      <path d={`M${win.x} ${win.y}h${w * 0.5}L${x + w * 0.2} ${y + h * 0.821}H${win.x}Z`} fill="#fff" opacity=".09" />
    </g>
  );
}

export function Polaroid({ z, say, photo, place, paint, opt, k }) {
  const all = { photo, place, k };
  if (opt !== 'big') {
    return (
      <>
        <defs><Orange k={k} /></defs>
        <g className="fan-l"><Print x={46} y={132} w={128} r={-14} n="l" {...all} /></g>
        <g className="fan-r"><Print x={226} y={122} w={128} r={13} n="r" {...all} /></g>
        <Print x={129} y={118} w={142} r={-2} z={z} say={say} paint={paint} {...all} />
      </>
    );
  }
  return (
    <>
      <defs><Orange k={k} /></defs>
      <g className="fan-r"><Print x={120} y={58} w={186} r={9} n="r" {...all} /></g>
      <Print x={96} y={54} w={196} r={-5} z={z} say={say} paint={paint} {...all} />
    </>
  );
}

const CUTS = { heart: cutHeart, square: cutSquare, circle: cutCircle };
const EDGE = {
  heart: <path d={HEART} transform="translate(110 110) scale(1.8)" />,
  square: <rect x="116" y="116" width="168" height="168" rx="9" />,
  circle: <circle cx="200" cy="200" r="89" />,
};

/** A heart, a square or a circle with a rounded, glossy edge, the photo set just inside it. */
function Gloss({ shape, z, photo, place, say, paint, k }) {
  const [mx, my, mk] = z.map;
  const band = z.photo[1] + z.photo[3] - 8;
  return (
    <g transform={`translate(${mx} ${my}) scale(${mk})`}>
      <g transform="translate(3 7)" fill={C.ink} opacity=".2">{EDGE[shape]}</g>
      <Printed src={CUTS[shape]} {...ALL} k={k} paint={paint}>
        <defs><clipPath id={`${k}e`}>{EDGE[shape]}</clipPath></defs>
        {photo && (
          <g clipPath={`url(#${k}e)`}>
            <Put z={z} photo={photo} place={place} words={Boolean(say)} k={k} shape={say ? <path d={`M100 100H300V${band}Q200 ${band + 26} 100 ${band}Z`} /> : undefined} />
          </g>
        )}
        {say && <Words box={photo ? z.text : z.words} max={z.max[photo ? 1 : 0]} fill={paint ? paint.on : C.brand}>{say}</Words>}
      </Printed>
      {/* the window it is standing near */}
      <g clipPath={`url(#${k}e)`} fill="#fff"><path d="M118 100h44l-58 104h-26ZM172 100h12l-70 124h-10Z" opacity=".22" /></g>
      <path d="M122 176Q128 124 178 117" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".45" />
    </g>
  );
}

export function Magnet({ z, say, photo, place, paint, opt, k }) {
  return (
    <>
      {/* the fridge door, and the shopping list the magnet is holding up */}
      <defs>
        <linearGradient id={`${k}d`} x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stopColor="#FFFDFA" /><stop offset=".55" stopColor="#F1E9E1" /><stop offset="1" stopColor="#DCCFC3" /></linearGradient>
        <linearGradient id={`${k}h`} x1="0" x2="1"><stop offset="0" stopColor="#8F8A85" /><stop offset=".4" stopColor="#F6F3F0" /><stop offset="1" stopColor="#77716B" /></linearGradient>
      </defs>
      <rect x="50" y="30" width="302" height="330" rx="24" fill={`url(#${k}d)`} />
      <rect x="51.5" y="31.5" width="299" height="327" rx="22.5" fill="none" stroke="#fff" strokeWidth="3" opacity=".7" />
      <rect x="78" y="76" width="16" height="132" rx="8" fill={C.ink} opacity=".16" /><rect x="72" y="70" width="14" height="132" rx="7" fill={`url(#${k}h)`} />
      <g transform="rotate(3 226 260)">
        <rect x="156" y="194" width="154" height="150" fill={C.ink} opacity=".12" />
        <rect x="150" y="188" width="156" height="150" fill="#fff" /><Paper x={150} y={188} w={156} h={150} />
        <g className="print" fontSize="20" fill={C.brand}><text x="172" y="268">milk, bread</text><text x="172" y="294">coriander</text><text x="172" y="320" opacity=".85">batteries</text></g>
        <path d="M170 289q46-7 92-3" stroke={C.brand} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </g>
      <g className="rattle"><Gloss shape={opt} z={z} photo={photo} place={place} say={say} paint={paint} k={k} /></g>
    </>
  );
}

/** The split ring and three links, lit from the left. */
const Ring = ({ k }) => (
  <>
    <defs><linearGradient id={`${k}y`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF8EF" /><stop offset=".35" stopColor="#C9A27E" /><stop offset=".6" stopColor="#8A5B3A" /><stop offset=".8" stopColor="#E9CDB2" /><stop offset="1" stopColor="#7A4A2C" /></linearGradient></defs>
    <circle cx="201" cy="61" r="33" fill="none" stroke={C.ink} strokeWidth="8" opacity=".18" />
    <circle cx="200" cy="58" r="33" fill="none" stroke={`url(#${k}y)`} strokeWidth="7" /><circle cx="200" cy="58" r="33" fill="none" stroke={C.ink} strokeWidth=".9" opacity=".4" />
  </>
);
const Links = ({ k }) => (
  <g fill="none" stroke={`url(#${k}y)`} strokeWidth="4.6"><ellipse cx="200" cy="102" rx="7" ry="12" /><ellipse cx="200.01" cy="121" rx="3.6" ry="12" /><ellipse cx="200" cy="140" rx="7" ry="12" /></g>
);

export function Keychain({ z, say, usual, photo, place, paint, opt, k }) {
  return (
    <>
      <Ring k={k} />
      <g className="swing">
        <Links k={k} />
        {opt === 'violin' && <Violin z={z} say={say || usual} paint={paint} k={k} />}
        {opt === 'heart' && (
          <>
            <defs>
              <mask id={`${k}h`} maskUnits="userSpaceOnUse" x="90" y="140" width="220" height="210" style={{ maskType: 'alpha' }}><image href={heartKey} x="101" y="154" width="198" height="186" /></mask>
            </defs>
            <image href={heartKey} x="96" y="155" width="214" height="201" style={{ filter: 'brightness(0)' }} opacity=".16" />
            <Printed src={heartKey} x={93} y={146} w={214} h={201} k={k} paint={paint}>
              {photo && (
                <g mask={`url(#${k}h)`}>
                  <Put z={z} photo={photo} place={place} words={Boolean(say)} k={k} shape={say ? <path d="M90 140H310V250Q200 280 90 250Z" /> : undefined} />
                </g>
              )}
              {say && <Words box={photo ? z.text : z.words} max={z.max[photo ? 1 : 0]} fill={paint ? paint.on : C.brand}>{say}</Words>}
            </Printed>
          </>
        )}
        {(opt === 'square' || opt === 'circle') && <Gloss shape={opt} z={z} photo={photo} place={place} say={say} paint={paint} k={k} />}
      </g>
    </>
  );
}

function Violin({ z, say, paint, k }) {
  return (
    <>
      <path d="M192 150h16v100h-16z" fill="#2A1008" /><path d="M194 150h4v100h-4z" fill="#fff" opacity=".14" />
      <Printed src={violin} {...ALL} k={k} paint={paint || tintOf('#B4551F')} />
      <path d="M200 216c20 0 34 9 34 25 0 11-12 15-12 27s22 18 22 46c0 26-19 40-44 40" fill="none" stroke={C.sand} strokeWidth="2" opacity=".55" />
      <path d="M196 160v176M200 160v176M204 160v176" stroke="#F3E9DE" strokeWidth="1.1" />
      <path d="M186 336h28l-4 14h-20z" fill="#2A1008" />
      <path d="M176 262q-7 12 0 24M224 262q7 12 0 24" stroke="#2A1008" strokeWidth="3.6" fill="none" strokeLinecap="round" />
      <rect x="147" y="299" width="108" height="33" rx="16.5" fill={C.ink} opacity=".25" /><rect x="146" y="296" width="108" height="33" rx="16.5" fill={C.white} />
      <Words box={z.words} max={z.max[0]} fill={C.brand}>{say}</Words>
    </>
  );
}

/* ── Phone cases ──────────────────────────────────────────────────────────── */

export function Case({ z, say, photo, place, paint, opt, k }) {
  const box = { x: 120, y: 20, w: 160.8, h: 330 };
  if (opt === 'hard') {
    const coat = paint || tintOf('#4B4A50');
    return (
      <>
        <rect x="128" y="30" width="158" height="328" rx="20" fill={C.ink} opacity=".2" />
        <g className="rattle">
          <Printed src={caseHard} {...box} w={158.9} k={k} paint={coat}>
            {/* on their own the words run up the case, the way a name on one does */}
            <g transform={photo ? undefined : 'rotate(-90 200 230)'}><Put z={z} say={say} photo={photo} place={place} k={k} fill={paint ? paint.on : C.sand} /></g>
          </Printed>
        </g>
      </>
    );
  }
  return (
    <>
      <defs>
        <clipPath id={`${k}c`}><rect x="121.5" y="21.5" width="157" height="327" rx="17" /></clipPath>
        <linearGradient id={`${k}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.ink} stopOpacity="0" /><stop offset="1" stopColor={C.ink} stopOpacity=".78" /></linearGradient>
      </defs>
      <rect x="128" y="30" width="160" height="328" rx="20" fill={C.ink} opacity=".2" />
      <g className="rattle">
        <Printed src={caseSoft} {...box} k={k}>
          <g clipPath={`url(#${k}c)`}>
            {!photo && <rect x="116" y="16" width="168" height="340" fill={paint ? paint.base : '#F6EFE3'} />}
            <Put z={z} photo={photo} place={place} k={k} />
            {photo && say && (paint ? <path d="M116 276Q200 298 284 276V352H116Z" fill={paint.base} /> : <rect x="116" y="240" width="168" height="112" fill={`url(#${k}f)`} />)}
          </g>
          {!photo && <Words box={z.words} max={z.max[0]} fill={paint ? paint.on : C.brand}>{say}</Words>}
        </Printed>
        {photo && say && <Words box={z.text} max={z.max[1]} fill={paint ? paint.on : C.white}>{say}</Words>}
        <path d="M238 24h18L168 346h-26Z" fill="#fff" opacity=".12" />
      </g>
    </>
  );
}

/* ── Pillows ──────────────────────────────────────────────────────────────── */

export function Pillow({ z, say, photo, place, paint, opt, k }) {
  const ink = paint ? paint.on : C.brand;
  if (opt === 'heart') {
    return (
      <>
        <Ground cy={330} rx={104} />
        <g className="squish">
          <Printed src={pillowHeart} {...ALL} k={k} paint={paint}>
            <defs><clipPath id={`${k}h`}><path d={HEART} transform="translate(38 30) scale(3.24)" /></clipPath></defs>
            <g clipPath={`url(#${k}h)`}>
              <Put z={z} say={say} photo={photo} place={place} k={k} fill={ink} shape={say ? <path d="M30 30H370V214Q200 250 30 214Z" /> : undefined} />
            </g>
          </Printed>
        </g>
      </>
    );
  }
  return (
    <>
      <Ground cy={340} rx={134} />
      <g className="squish">
        <Printed src={pillowSquare} {...ALL} k={k} paint={paint}><Put z={z} say={say} photo={photo} place={place} k={k} fill={ink} /></Printed>
      </g>
    </>
  );
}

/* ── Calendars ────────────────────────────────────────────────────────────── */

export function Calendar({ z, say, photo, place, paint, opt, k }) {
  const page = paint || { base: C.white, on: C.brand, dot: C.shade };
  const days = [];
  for (let r = 0; r < 4; r += 1) for (let c = 0; c < 7; c += 1) days.push([r, c]);
  return (
    <>
      <defs>
        <linearGradient id={`${k}v`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.ink} stopOpacity=".2" /><stop offset=".07" stopColor={C.ink} stopOpacity=".02" /><stop offset=".7" stopColor="#fff" stopOpacity=".08" /><stop offset="1" stopColor={C.ink} stopOpacity=".12" /></linearGradient>
        <linearGradient id={`${k}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A1D0B" /><stop offset="1" stopColor="#8A4422" /></linearGradient>
        <linearGradient id={`${k}w`} x1="0" x2="1"><stop offset="0" stopColor="#6B6560" /><stop offset=".45" stopColor="#FBF8F5" /><stop offset="1" stopColor="#5C5651" /></linearGradient>
      </defs>
      <Ground cy={342} rx={150} />
      {opt === 'two' && (
        <g transform="rotate(7 200 330)">
          <rect x="92" y="54" width="226" height="270" fill={C.sand} /><rect x="106" y="76" width="198" height="140" fill={C.accent} /><rect x="92" y="54" width="226" height="270" fill={`url(#${k}v)`} />
        </g>
      )}
      <path d="M72 342L92 296H308L328 342Z" fill={`url(#${k}b)`} />
      <g className="page">
        <rect x="86" y="68" width="236" height="266" fill={C.ink} opacity=".14" /><rect x="84" y="65" width="235" height="266" fill="#E9DCD1" />
        <rect x="82" y="62" width="236" height="266" fill={page.base} />
        {!photo && <rect x="98" y="84" width="204" height="118" fill={page.on} />}
        <Put z={z} say={say} photo={photo} place={place} k={k} fill={photo ? page.on : page.base} />
        {/* one date is theirs, and it is circled */}
        {days.map(([r, c]) => <circle key={`${r}-${c}`} cx={116 + c * 28} cy={254 + r * 19} r="4" fill={r === 1 && c === 4 ? page.on : page.dot} />)}
        <circle cx={116 + 4 * 28} cy={273} r="11" fill="none" stroke={page.on} strokeWidth="3" />
        <rect x="82" y="62" width="236" height="266" fill={`url(#${k}v)`} /><Paper x={82} y={62} w={236} h={266} />
        {[108, 139, 170, 200, 230, 261, 292].map((x) => (
          <g key={x}><circle cx={x} cy="73" r="4" fill={C.ink} opacity=".55" /><path d={`M${x - 2.5} 50q2.5-4 5 0v23h-5z`} fill={`url(#${k}w)`} /></g>
        ))}
      </g>
    </>
  );
}

/* ── Cube box, magazine ───────────────────────────────────────────────────── */

export function Cube({ z, say, photo, place, paint, on, k }) {
  const box = paint || tintOf(on === 'brand' ? C.accent : C.brand);
  const face = (id, a, b) => <linearGradient id={`${k}${id}`} x1="0" y1="0" x2={id === 't' ? 1 : 0} y2="1"><stop offset="0" stopColor="#fff" stopOpacity={a} /><stop offset="1" stopColor={C.ink} stopOpacity={b} /></linearGradient>;
  return (
    <>
      <defs>{face('t', 0.34, 0.02)}{face('f', 0.1, 0.16)}{face('s', 0, 0.42)}<Orange k={k} /></defs>
      <Ground cy={344} rx={142} />
      {/* the lid, lifted */}
      <g className="lid">
        <path d="M200 12l112 42-112 42L88 54Z" fill={box.hi} /><path d="M200 12l112 42-112 42L88 54Z" fill={`url(#${k}t)`} />
        <path d="M88 54l112 42v22L88 76Z" fill={box.base} /><path d="M312 54L200 96v22l112-42Z" fill={box.lo} />
        <path d="M88 54l112 42 112-42" fill="none" stroke="#fff" strokeWidth="1.5" opacity=".4" />
      </g>
      {/* inside, then what comes out of it, then the front walls */}
      <path d="M200 166l116 46-116 46L84 212Z" fill={C.ink} /><path d="M200 166l116 46-6 3-110-43-110 43-6-3Z" fill={box.lo} />
      <g className="fan-l"><Print x={104} y={124} w={86} r={-14} n="l" photo={photo} place={place} k={k} /></g>
      <g className="fan-r"><Print x={210} y={120} w={86} r={13} n="r" photo={photo} place={place} k={k} /></g>
      <Print x={152} y={108} w={98} r={-1} z={z} photo={photo} place={place} k={k} />
      <path d="M84 212l116 46v90L84 302Z" fill={box.base} /><path d="M84 212l116 46v90L84 302Z" fill={`url(#${k}f)`} />
      <path d="M316 212l-116 46v90l116-46Z" fill={box.lo} /><path d="M316 212l-116 46v90l116-46Z" fill={`url(#${k}s)`} />
      <path d="M84 212l116 46 116-46M200 258v90" fill="none" stroke="#fff" strokeWidth="1.6" opacity=".32" />
      {say && <g transform="matrix(1 .397 0 1 84 212)"><Say x={58} y={46} w={92} h={62} max={z.max[0]} fill={box.on}>{say}</Say></g>}
    </>
  );
}

export function Magazine({ z, say, usual, photo, place, paint, k }) {
  const ink = photo ? C.cream : C.ink;
  return (
    <>
      <defs>
        <clipPath id={`${k}g`}><rect x="92" y="38" width="216" height="302" /></clipPath>
        <linearGradient id={`${k}s`} x1="0" x2="1"><stop offset="0" stopColor={C.ink} stopOpacity=".42" /><stop offset=".045" stopColor={C.ink} stopOpacity=".06" /><stop offset=".07" stopColor="#fff" stopOpacity=".34" /><stop offset=".13" stopColor="#fff" stopOpacity="0" /><stop offset=".72" stopColor="#fff" stopOpacity=".1" /><stop offset="1" stopColor={C.ink} stopOpacity=".12" /></linearGradient>
        <linearGradient id={`${k}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.ink} stopOpacity="0" /><stop offset=".5" stopColor={C.ink} stopOpacity=".72" /></linearGradient>
      </defs>
      <Ground cy={348} rx={128} />
      {/* the pages under the cover */}
      <path d="M308 38l10 8v302l-10-8zM92 340l10 8h216l-10-8z" fill="#F4EBE2" /><path d="M311 41v302M314 43v302M95 343h216M98 346h216" stroke={C.ink} strokeWidth=".8" opacity=".25" />
      <g className="open" style={{ isolation: 'isolate' }}>
        <rect x="92" y="38" width="216" height="302" fill={C.sand} />
        <Put z={z} photo={photo} place={place} k={k} />
        <g clipPath={`url(#${k}g)`}>
          <path d="M92 38H308V128H92Z" fill={paint ? paint.base : C.brand} />
          {photo && <rect x="92" y="214" width="216" height="126" fill={`url(#${k}f)`} />}
        </g>
        <Words box={z.words} max={z.max[0]} fill={paint ? paint.on : C.cream}>{(say || usual).toUpperCase()}</Words>
        {!photo && (
          <g className="print" fill={C.brand}><text x="108" y="166" fontSize="27">The whole</text><text x="108" y="193" fontSize="27">story, page</text><text x="108" y="220" fontSize="27">by page</text></g>
        )}
        <g className="print print--sans" fontSize="13.5" fill={ink}><text x="108" y={photo ? 292 : 262}>Also inside:</text><text x="108" y={photo ? 310 : 280}>that trip, that haircut,</text><text x="108" y={photo ? 328 : 298}>and what they said next</text></g>
        <rect x="268" y="296" width="30" height="32" fill={C.cream} />
        <path d="M273 300v24M277 300v24M283 300v24M286 300v24M290 300v24M294 300v24" stroke={C.ink} strokeWidth="1.8" />
        <rect x="92" y="38" width="216" height="302" fill={`url(#${k}s)`} /><Paper x={92} y={38} w={216} h={302} />
      </g>
    </>
  );
}

/* ── Clothing ─────────────────────────────────────────────────────────────── */

export function Clothing({ z, say, usual, photo, place, paint, opt, on, k }) {
  const print = { z, say, photo, place, k };
  if (opt === 'hoodie') {
    const cloth = paint || tintOf(on === 'accent' ? C.brand : C.accent);
    return (
      <g className="squish">
        <Printed src={hoodie} {...ALL} k={k} paint={cloth}><Put {...print} fill={cloth.on} /></Printed>
      </g>
    );
  }
  if (opt === 'polo') {
    return (
      <g className="squish">
        <Printed src={polo} {...ALL} k={k} paint={paint}><Put {...print} photo={null} say={say || usual} fill={paint ? paint.on : C.brand} /></Printed>
      </g>
    );
  }
  return (
    <g className="squish">
      <Printed src={tee} x={73} y={54} w={254} h={284.8} k={k} paint={paint}><Put {...print} fill={paint ? paint.on : C.brand} /></Printed>
    </g>
  );
}
