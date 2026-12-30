// Clock times in plain words, for the promise that everything arrives within 24 hours.
// The pre-rendered page has no clock, so useNow() is null until the browser takes over.
import { useEffect, useState } from 'react';

export const HOUR = 3600e3;
export const later = (now, hours) => new Date(now.getTime() + hours * HOUR);

export function useNow() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const t = setInterval(tick, 20000);
    return () => clearInterval(t);
  }, []);
  return now;
}

/** '7:40 pm', or '7 pm' on the hour. */
export const clock = (d) => {
  const m = d.getMinutes();
  return `${d.getHours() % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${d.getHours() < 12 ? 'am' : 'pm'}`;
};

const midnight = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

/** 'today', 'tomorrow', or 'on Friday'. */
export const dayWord = (d, now) => {
  const n = Math.round((midnight(d) - midnight(now)) / (24 * HOUR));
  return n === 0 ? 'today' : n === 1 ? 'tomorrow' : `on ${d.toLocaleDateString('en-IN', { weekday: 'long' })}`;
};
/** The two together. Nobody plans for 5 am, so before eight is 'early' and after nine is 'late'. */
export const clockDay = (d, now) => {
  const day = dayWord(d, now);
  if (d.getHours() < 8) return `early ${day}`;
  if (d.getHours() >= 21) return day === 'today' ? 'tonight' : `late ${day}`;
  return `${clock(d)} ${day}`;
};

/** The same moment on the nearest full hour, by the visitor's own clock. */
export const onTheHour = (d) => { const x = new Date(d); x.setHours(d.getHours() + (d.getMinutes() >= 30 ? 1 : 0), 0, 0, 0); return x; };

/** Where the 24 hours run out if they say yes now. Nobody opens the door at 2 am, so nights are rounded on. */
export const byWhen = (now) => {
  const h = now.getHours();
  return h >= 21 ? 'tomorrow night' : h < 8 ? 'tomorrow morning' : `${clock(now)} tomorrow`;
};

/** 51 -> '51st'. */
export const nth = (n) => `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'}`;
