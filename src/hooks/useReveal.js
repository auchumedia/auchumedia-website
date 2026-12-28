import { useEffect, useRef, useState } from 'react';

// Apparition douce unique au premier passage dans la zone visible (voir
// tokens.css: .reveal/.is-in). Respecte prefers-reduced-motion en affichant
// le contenu immédiatement, sans observer ni transition.
export default function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [isIn, setIsIn] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setIsIn(true); return undefined; }
    const el = ref.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsIn(true); obs.disconnect(); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, isIn];
}
