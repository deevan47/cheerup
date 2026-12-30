import { sayOf } from '../../data/products';
import { usePrint } from '../../lib/gift';
import { C, tintOf } from '../../art/parts';
import { Frame } from '../../art/gifts';
import { zoneOf } from '../../art/zones';

/**
 * A room drawn in real inches (1 unit = 1 inch), so a frame can be judged against
 * things whose size everyone knows: a chair, a side table, a cup of chai.
 * Up to 8 in stands on the table; anything bigger goes on the wall.
 */
export default function FrameWall({ size }) {
  const { photo, words, tint, place } = usePrint();
  const h = size;
  const w = size * 0.841;
  const onTable = size <= 8;
  const cx = onTable ? 104 : 80;
  const bottom = onTable ? 66 : 38 + h / 2;   // 96 is the floor
  return (
    <div className="room__scene tone-brand">
      <svg viewBox="-16 -14 192 118" role="img" aria-label={`A ${size} inch frame, drawn to scale beside a chair`} preserveAspectRatio="xMidYMax slice">
        <defs>
          <radialGradient id="room-light" cx=".5" cy=".3" r=".62"><stop offset="0" stopColor="#FFD9B0" stopOpacity=".42" /><stop offset=".55" stopColor="#FFC48F" stopOpacity=".1" /><stop offset="1" stopColor={C.ink} stopOpacity=".34" /></radialGradient>
          <linearGradient id="room-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A3A17" /><stop offset="1" stopColor={C.dark} /></linearGradient>
        </defs>
        <rect x="-80" y="-60" width="320" height="156" fill="url(#room-light)" />
        <rect x="-80" y="96" width="320" height="30" fill="url(#room-floor)" />
        <rect x="-80" y="93.6" width="320" height="2.4" fill={C.accent} />
        <ellipse cx="46" cy="96.6" rx="19" ry="1.3" fill={C.ink} opacity=".3" /><ellipse cx="109" cy="96.6" rx="19" ry="1.3" fill={C.ink} opacity=".3" />
        {/* the chair: seat at 17 in, back to 34 in */}
        <g fill={C.ink}>
          <path d="M36 62h18a2 2 0 0 1 2 2v13H34V64a2 2 0 0 1 2-2Z" />
          <path d="M31 77h29a1.6 1.6 0 0 1 1.6 1.6V82H29.6v-3.4A1.6 1.6 0 0 1 31 77Z" />
          <path d="M31 82h2.4L32.6 96h-2ZM57.600 82H60l.6 14h-2ZM38 82h1.800v11H38ZM51 82h1.800v11H51Z" />
        </g>
        <path d="M37.500 65.500h15v9h-15Z" fill={C.accent} />
        {/* the side table, 30 in high, and a 4 in cup */}
        <g fill={C.sand}><rect x="92" y="66" width="34" height="2" rx=".6" /><path d="M95 68h1.600l-1 28h-1.600ZM121.400 68h1.600l1 28h-1.600Z" /></g>
        <rect x="96" y="80" width="26" height="1.400" fill={C.sand} />
        <g><path d="M117 62h3.600v3a1 1 0 0 1-1 1H118a1 1 0 0 1-1-1Z" fill={C.cream} /><path d="M120.600 62.800c2-.2 2 2.200 0 2.200" fill="none" stroke={C.cream} strokeWidth=".6" /></g>

        <g key={onTable ? 't' : 'w'} className="room__frame" style={{ transform: `translate(${cx}px, ${bottom}px)` }}>
          <rect x={-w / 2 + size * 0.03} y={-h + size * 0.04} width={w} height={h} fill={C.ink} opacity=".22" /><rect x={-w / 2 + size * 0.012} y={-h + size * 0.018} width={w} height={h} fill={C.ink} opacity=".3" />
          <svg className="room__print" x={-w / 2} y={-h} width={w} height={h} viewBox="78 62 244 290"><Frame z={zoneOf('frames')} say={words || (photo ? '' : sayOf('frames'))} photo={photo} place={place} paint={tintOf(tint) || tintOf('#6B3216')} k="room" /></svg>
        </g>
      </svg>
    </div>
  );
}
