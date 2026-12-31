'use client';

import { useEffect, useRef, useState } from 'react';

// 30-second demo of the intake & booking assistant: a customer texts a made-up
// plumber after hours and gets booked; the owner's morning view appears at the end.
// Plays once when scrolled into view; Replay restarts it; reduced motion shows it all.

const LENGTH = 30;

type Line = { at: number; from: 'customer' | 'assistant'; text: string; chips?: string[] };

const SCRIPT: Line[] = [
  { at: 0.6, from: 'customer', text: 'Hi, my water heater is leaking all over the garage floor. Anyone around tonight?' },
  {
    at: 4.2,
    from: 'assistant',
    text: "Sorry about that! This is Pine & Copper's after-hours assistant. If water is spreading, turn the cold-water valve on top of the heater clockwise to stop it. Is it a steady leak or a slow drip now?",
  },
  { at: 9.6, from: 'customer', text: 'Slow drip now that I shut it off. Gas heater, maybe 10 years old.' },
  { at: 13, from: 'assistant', text: "Got it, that can wait until morning safely. What's the address, and will someone be home tomorrow?" },
  { at: 16.4, from: 'customer', text: '14 Example Ct, Raleigh. Home all day.' },
  { at: 19.4, from: 'assistant', text: 'Thanks! I can get a tech to you tomorrow. Which window works?', chips: ['8–10 AM', '10–12 PM'] },
  { at: 22.2, from: 'customer', text: '8–10 please' },
  {
    at: 25,
    from: 'assistant',
    text: "You're booked ✅ Tomorrow 8–10 AM, water heater leak, 14 Example Ct. Your tech will text when they're on the way.",
  },
];

const OWNER_AT = 26.8;
const TYPING = 1.6;

function clock(t: number) {
  const s = Math.min(LENGTH, Math.floor(t));
  return `0:${String(s).padStart(2, '0')}`;
}

export default function IntakeDemo() {
  const [t, setT] = useState(0);
  const [run, setRun] = useState(0);
  const [started, setStarted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);

  // Start when the demo scrolls into view (or at once for reduced motion).
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setT(LENGTH);
      return;
    }
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const next = (now - t0) / 1000;
      setT(Math.min(LENGTH, next));
      if (next < LENGTH) raf = requestAnimationFrame(tick);
    };
    setT(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, run]);

  const shown = SCRIPT.filter((l) => l.at <= t);
  const typing = SCRIPT.find((l) => l.from === 'assistant' && t < l.at && t >= l.at - TYPING);
  const ownerVisible = t >= OWNER_AT;

  // Keep the newest text in view inside the phone only (never scroll the page).
  useEffect(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [shown.length, typing]);

  const replay = () => {
    setStarted(true);
    setRun((r) => r + 1);
  };

  return (
    <div ref={rootRef} className="grid lg:grid-cols-[minmax(0,360px)_1fr] gap-10 lg:gap-14 items-center">
      {/* Phone */}
      <div className="mx-auto w-full max-w-[340px]">
        <div
          className="rounded-[2.2rem] p-2.5"
          style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', boxShadow: '0 20px 50px -24px rgba(20,30,60,0.35)' }}
        >
          <div className="rounded-[1.7rem] overflow-hidden flex flex-col" style={{ background: '#0b1220', height: 520 }}>
            <div className="flex items-center justify-between px-5 pt-3 pb-2 text-[11px]" style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'var(--font-jetbrains-mono)' }}>
              <span>10:47 PM</span>
              <span aria-hidden>▂▄▆ ●</span>
            </div>
            <div className="px-5 pb-3 text-center" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <p className="text-sm font-semibold" style={{ color: '#fff', fontFamily: 'var(--font-space-grotesk)' }}>
                Pine &amp; Copper Plumbing
              </p>
              <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-body)' }}>
                a made-up business · text message
              </p>
            </div>
            <div ref={threadRef} className="flex-1 overflow-y-auto px-3.5 py-4 space-y-2.5" aria-live="polite">
              {shown.map((l) => (
                <div key={l.at} className={l.from === 'customer' ? 'flex justify-end' : 'flex justify-start'}>
                  <div className="max-w-[82%]">
                    <p
                      className="text-[13px] leading-snug px-3.5 py-2 rounded-2xl demo-pop"
                      style={
                        l.from === 'customer'
                          ? { background: '#2f7cf6', color: '#fff', borderBottomRightRadius: 6, fontFamily: 'var(--font-body)' }
                          : { background: 'rgba(255,255,255,0.12)', color: '#f1f5f9', borderBottomLeftRadius: 6, fontFamily: 'var(--font-body)' }
                      }
                    >
                      {l.text}
                    </p>
                    {l.chips && (
                      <div className="flex gap-2 mt-1.5">
                        {l.chips.map((c) => (
                          <span
                            key={c}
                            className="text-[11px] px-2.5 py-1 rounded-full"
                            style={{ border: '1px solid rgba(255,255,255,0.3)', color: '#e2e8f0', fontFamily: 'var(--font-body)' }}
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <span className="px-3.5 py-2.5 rounded-2xl inline-flex gap-1" style={{ background: 'rgba(255,255,255,0.12)' }} aria-label="typing">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#cbd5e1', animationDelay: `${i * 0.18}s` }} />
                    ))}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4 flex items-center gap-3">
          <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: 'var(--glass-border)' }}>
            <div className="h-full" style={{ width: `${(t / LENGTH) * 100}%`, background: 'var(--gold)' }} />
          </div>
          <span className="text-xs tabular-nums" style={{ color: 'var(--cream-dim)', fontFamily: 'var(--font-jetbrains-mono)' }}>
            {clock(t)} / 0:30
          </span>
          <button type="button" onClick={replay} className="btn-ghost" style={{ padding: "0.35rem 0.8rem", fontSize: "0.65rem" }}>
            Replay
          </button>
        </div>
      </div>

      {/* What the owner sees */}
      <div>
        <p className="eyebrow mb-3">Demo · 30 seconds</p>
        <h3 className="text-2xl lg:text-3xl font-bold leading-tight mb-4" style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}>
          A customer texts at 10:47 PM. They&apos;re booked before they put the phone down.
        </h3>
        <p className="leading-relaxed mb-8 max-w-xl" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
          This is what an intake &amp; booking assistant does for a small business. It answers from your own
          services and policies, asks the questions you always ask, and books into your real calendar.
          Anything about price, a promise or an upset customer comes to you instead.
        </p>
        <div
          className="card p-6 max-w-xl transition-all duration-700"
          style={{ opacity: ownerVisible ? 1 : 0.25, transform: ownerVisible ? 'none' : 'translateY(8px)' }}
          aria-hidden={!ownerVisible}
        >
          <p className="text-xs mb-4" style={{ color: 'var(--gold)', fontFamily: 'var(--font-jetbrains-mono)' }}>
            WHAT THE OWNER SEES AT 7 AM
          </p>
          <div className="rounded-lg p-4 mb-4" style={{ background: 'rgba(var(--accent-rgb), 0.07)', border: '1px solid rgba(var(--accent-rgb), 0.18)' }}>
            <p className="text-sm font-semibold" style={{ color: 'var(--cream)', fontFamily: 'var(--font-space-grotesk)' }}>
              8:00 – 10:00 AM · Water heater leak
            </p>
            <p className="text-sm mt-1 leading-relaxed" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
              14 Example Ct, Raleigh · gas heater, about 10 years old · slow drip, supply valve off · new customer,
              booked by text after hours
            </p>
          </div>
          <p className="text-sm" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
            Overnight: <span style={{ color: 'var(--cream)' }}>1 lead booked, 0 missed.</span> Nobody had to pick up the phone.
          </p>
        </div>
      </div>
    </div>
  );
}
