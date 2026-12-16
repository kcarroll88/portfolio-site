'use client';

import { useEffect } from 'react';

// Site-wide motion layer, mounted once in the layout. Kept deliberately quiet:
// only a soft fade-up for [data-reveal] blocks as they scroll into view.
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

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
