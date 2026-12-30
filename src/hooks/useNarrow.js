import { useEffect, useState } from 'react';

// "Narrow" = below 1100px: mobile menu, sticky WhatsApp bar, stacked layouts.
// Matches the breakpoint comment in styles/global.css. Keep the two in step.
export const NARROW_BREAKPOINT = 1100;

const isNarrow = () => window.innerWidth < NARROW_BREAKPOINT;

export default function useNarrow() {
  // Always starts as the desktop layout, the one the pre-rendered page was built with, even on
  // a phone. Starting with the real width made the first browser render differ from that page,
  // and React then leaves the old classes in place. The effect puts it right at once.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const onResize = () => setNarrow(isNarrow());
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return narrow;
}
