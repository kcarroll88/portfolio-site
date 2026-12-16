'use client';

import { useEffect, useRef } from 'react';

// Site-wide motion layer, mounted once in the layout:
// - scroll progress bar at the very top
// - cursor spotlight on cards (.card / .spot get --mx/--my)
// - scroll reveals for [data-reveal] (only once html has .fx, so no-JS still shows everything)
// - magnetic primary buttons (.magnetic) and 3D tilt ([data-tilt])
// Everything is skipped under prefers-reduced-motion.

export default function Effects() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const root = document.getElementById('scroll-root');
    const scroller = () =>
      root && root.scrollHeight > root.clientHeight + 1
        ? { top: root.scrollTop, max: root.scrollHeight - root.clientHeight }
        : { top: window.scrollY, max: document.documentElement.scrollHeight - window.innerHeight };

    // Progress bar
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const { top, max } = scroller();
        if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? top / max : 0})`;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    root?.addEventListener('scroll', onScroll, { passive: true });

    if (reduce) {
      return () => {
        window.removeEventListener('scroll', onScroll);
        root?.removeEventListener('scroll', onScroll);
      };
    }

    document.documentElement.classList.add('fx');

    // Reveals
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

    // Spotlight + tilt + magnetic (pointer devices only)
    const onMove = (e: PointerEvent) => {
      if (!fine) return;
      const target = e.target as Element | null;
      const card = target?.closest?.('.card, .spot') as HTMLElement | null;
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
      const tilt = target?.closest?.('[data-tilt]') as HTMLElement | null;
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        const max = Number(tilt.dataset.tilt) || 6;
        tilt.style.transform = `perspective(1200px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`;
      }
      const mag = target?.closest?.('.magnetic') as HTMLElement | null;
      if (mag) {
        const r = mag.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        mag.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
      }
    };
    const onOut = (e: PointerEvent) => {
      const from = e.target as Element | null;
      const to = e.relatedTarget as Element | null;
      const tilt = from?.closest?.('[data-tilt]') as HTMLElement | null;
      if (tilt && !tilt.contains(to)) tilt.style.transform = '';
      const mag = from?.closest?.('.magnetic') as HTMLElement | null;
      if (mag && !mag.contains(to)) mag.style.transform = '';
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      root?.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div ref={barRef} className="scroll-progress-bar" />
    </div>
  );
}
