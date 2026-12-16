'use client';

import { useEffect } from 'react';

// Site-wide motion layer, mounted once in the layout:
// - fade-up reveals for [data-reveal] blocks as they scroll into view;
// - a soft cursor light on .card surfaces (sets --mx/--my on the card under the pointer).
// It turns on (html.fx) only when JS runs and prefers-reduced-motion is off,
// so no-JS and reduced-motion visitors see everything static.

export default function Effects() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('fx');

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    const watch = () =>
      document.querySelectorAll('[data-reveal]:not(.in)').forEach((el) => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });

    let raf = 0;
    const onMove = (ev: PointerEvent) => {
      if (ev.pointerType !== 'mouse') return;
      const card = (ev.target as Element | null)?.closest?.('.card') as HTMLElement | null;
      if (!card) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${ev.clientX - r.left}px`);
        card.style.setProperty('--my', `${ev.clientY - r.top}px`);
      });
    };
    document.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      document.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
