/**
 * How many so far, counted the way anyone counts: four strokes and one across. Every stroke
 * leans and bends its own way, because a hand made it. The same number always draws the same.
 */
const roll = (seed) => { let x = seed * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };

function strokes(bundle, n) {
  const r = roll(bundle * 37 + 11);
  const by = (v) => (r() - 0.5) * 2 * v;
  const out = [];
  for (let i = 0; i < Math.min(4, n); i += 1) {
    const x = 20 + i * 21 + by(3.4);
    const top = 12 + by(6); const end = 88 + by(6); const lean = by(5) - 2;
    out.push([`M${(x - lean).toFixed(1)} ${top.toFixed(1)}C${(x + by(4)).toFixed(1)} ${(38 + by(6)).toFixed(1)} ${(x + by(4)).toFixed(1)} ${(62 + by(6)).toFixed(1)} ${(x + lean).toFixed(1)} ${end.toFixed(1)}`, 5.4 + r() * 2]);
  }
  if (n >= 5) out.push([`M${(4 + by(3)).toFixed(1)} ${(76 + by(7)).toFixed(1)}C${(34 + by(5)).toFixed(1)} ${(58 + by(6)).toFixed(1)} ${(70 + by(5)).toFixed(1)} ${(42 + by(6)).toFixed(1)} ${(102 + by(4)).toFixed(1)} ${(22 + by(7)).toFixed(1)}`, 5.6 + r() * 2]);
  return out;
}

export default function Tally({ n }) {
  return (
    <ul className="tally" aria-hidden="true">
      {Array.from({ length: Math.ceil(n / 5) }, (_, b) => (
        <li key={b}>
          <svg viewBox="0 0 106 100" fill="none" stroke="currentColor" strokeLinecap="round">
            {strokes(b, n - b * 5).map(([d, w], i) => <path key={i} d={d} strokeWidth={w.toFixed(1)} pathLength="1" />)}
          </svg>
        </li>
      ))}
    </ul>
  );
}
