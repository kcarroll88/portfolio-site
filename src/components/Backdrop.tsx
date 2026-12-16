'use client';

import { useEffect, useRef } from 'react';

// Full-page backdrop: slow aurora blobs (CSS) under an interactive dot grid (canvas).
// Dots near the pointer lift and glow gold; "signals" run along the grid lines like data.
// Reduced motion: the grid is drawn once and nothing moves.

interface Signal {
  horizontal: boolean;
  line: number; // grid index of the row/column it runs on
  pos: number; // px along the line
  speed: number;
  len: number;
}

const GAP = 30;

export default function Backdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let running = true;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let signals: Signal[] = [];
    let t = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw();
    };

    const spawn = (): Signal => {
      const horizontal = Math.random() < 0.6;
      const lines = Math.floor((horizontal ? h : w) / GAP);
      return {
        horizontal,
        line: 1 + Math.floor(Math.random() * Math.max(1, lines - 1)),
        pos: -120,
        speed: 1.2 + Math.random() * 2.2,
        len: 80 + Math.random() * 120,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.15;
      mouse.y += (mouse.ty - mouse.y) * 0.15;

      // Signals on the grid lines
      if (!reduce) {
        if (signals.length < (w < 700 ? 3 : 6) && Math.random() < 0.02) signals.push(spawn());
        signals = signals.filter((s) => s.pos - s.len < (s.horizontal ? w : h) + 20);
        for (const s of signals) {
          s.pos += s.speed;
          const c = s.line * GAP;
          const g = s.horizontal
            ? ctx.createLinearGradient(s.pos - s.len, 0, s.pos, 0)
            : ctx.createLinearGradient(0, s.pos - s.len, 0, s.pos);
          g.addColorStop(0, 'rgba(219,168,74,0)');
          g.addColorStop(1, 'rgba(219,168,74,0.55)');
          ctx.strokeStyle = g;
          ctx.lineWidth = 1;
          ctx.beginPath();
          if (s.horizontal) {
            ctx.moveTo(s.pos - s.len, c);
            ctx.lineTo(s.pos, c);
          } else {
            ctx.moveTo(c, s.pos - s.len);
            ctx.lineTo(c, s.pos);
          }
          ctx.stroke();
          ctx.fillStyle = 'rgba(255,214,140,0.9)';
          ctx.beginPath();
          if (s.horizontal) ctx.arc(s.pos, c, 1.4, 0, Math.PI * 2);
          else ctx.arc(c, s.pos, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Dot grid
      const R = 170;
      for (let y = GAP; y < h; y += GAP) {
        for (let x = GAP; x < w; x += GAP) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const wave = reduce ? 0 : (Math.sin(x * 0.012 + y * 0.008 - t * 0.02) + 1) * 0.5;
          let a = 0.11 + wave * 0.08;
          let r = 0.8;
          let px = x;
          let py = y;
          if (d < R) {
            const k = 1 - d / R;
            a += k * 0.6;
            r += k * 1.3;
            px += (dx / (d || 1)) * k * 6;
            py += (dy / (d || 1)) * k * 6;
            ctx.fillStyle = `rgba(219,168,74,${a})`;
          } else {
            ctx.fillStyle = `rgba(200,210,230,${a})`;
          }
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      t++;
      if (!reduce && running) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      if (mouse.x < -999) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }
    };
    const onLeave = () => {
      mouse.tx = -9999;
      mouse.ty = -9999;
    };
    const onVis = () => {
      running = !document.hidden;
      cancelAnimationFrame(raf);
      if (running && !reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    if (!reduce) raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />
      <div className="aurora aurora-3" />
      <canvas ref={canvasRef} className="backdrop-grid" />
      <div className="backdrop-vignette" />
    </div>
  );
}
