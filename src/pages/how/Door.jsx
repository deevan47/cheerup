import { useEffect, useRef, useState } from 'react';
import Art from '../../art/Art';

/** Ding, dong. Two notes made in the browser, so there is no sound file to load. */
function chime(ctx) {
  [[659.25, 0], [523.25, 0.42]].forEach(([hz, at]) => {
    [[1, 0.22], [2, 0.07], [3.01, 0.03]].forEach(([mult, vol]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + at;
      osc.frequency.value = hz * mult;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 1.6);
    });
  });
}

/** Their front door. Press the bell and find out what is behind it. */
export default function Door() {
  const [state, setState] = useState('shut');   // shut, ringing, open
  const audio = useRef(null);
  const timer = useRef(0);
  useEffect(() => () => { clearTimeout(timer.current); if (audio.current) audio.current.close(); }, []);

  const ring = () => {
    if (state === 'ringing') return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!audio.current) audio.current = new Ctx();
      audio.current.resume();
      chime(audio.current);
    } catch { /* no sound here, the door still opens */ }
    const wasOpen = state === 'open';
    setState('ringing');
    timer.current = setTimeout(() => setState('open'), wasOpen ? 1100 : 900);
  };

  return (
    <div className={`door is-${state}`}>
      <div className="door__frame">
        <div className="door__inside tone-accent">
          <p>Surprise!</p>
          <Art cat="cube" opt="box" className="door__gift" />
        </div>
        <div className="door__leaf" aria-hidden="true"><i /><i /><span /></div>
      </div>
      <div className="door__bell">
        <button type="button" onClick={ring} aria-label="Ring the doorbell"><span /></button>
        <p aria-live="polite">{state === 'open' ? 'That’s for them.' : state === 'ringing' ? 'Ding-dong.' : 'Go on, ring it.'}</p>
      </div>
    </div>
  );
}
