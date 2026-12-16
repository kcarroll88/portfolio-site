'use client';

import { motion } from 'framer-motion';
import ChatInterface from './ChatInterface';
import { BOOK_HREF, BOOK_LABEL } from '@/lib/site';

const PROOF = [
  { value: 'WispOS Desktop', label: 'AI desktop I design & build' },
  { value: '166 RPS', label: 'production RAG platform, load tested' },
  { value: '5+ yrs', label: 'enterprise SaaS, enablement & support' },
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">
          <div>
            <motion.div {...rise(0.15)} className="pill mb-8">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#28CA41' }} />
              Taking new clients · Raleigh &amp; remote
            </motion.div>

            <motion.h1
              {...rise(0.3)}
              className="text-[2.6rem] leading-[1.05] sm:text-6xl xl:text-[4.1rem] font-bold tracking-tight mb-6"
              style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
            >
              Put AI to work
              <br />
              in your business.
              <br />
              <span className="text-gold-gradient">Not just in a chat box.</span>
            </motion.h1>

            <motion.p
              {...rise(0.45)}
              className="text-lg lg:text-xl leading-relaxed max-w-xl mb-10"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--cream-muted)' }}
            >
              I&apos;m <span style={{ color: 'var(--cream)' }}>Keenan Carroll</span>, an AI engineer and
              consultant. I help small businesses find where AI saves real hours, then build the
              automations, agents and assistants that do the work, and train your team to run them.
            </motion.p>

            <motion.div {...rise(0.6)} className="flex flex-wrap gap-4 mb-14">
              <a href={BOOK_HREF} className="btn-solid btn-lg">
                {BOOK_LABEL}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a href="#services" className="btn-ghost btn-lg">
                See how I help
              </a>
            </motion.div>

            <motion.dl
              {...rise(0.75)}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl pt-8"
              style={{ borderTop: '1px solid var(--glass-border-subtle)' }}
            >
              {PROOF.map((p) => (
                <div key={p.label}>
                  <dt
                    className="text-lg font-semibold mb-1"
                    style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--gold-light)' }}
                  >
                    {p.value}
                  </dt>
                  <dd className="text-xs leading-snug" style={{ color: 'var(--cream-dim)', fontFamily: 'var(--font-body)' }}>
                    {p.label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="flex flex-col w-full lg:w-auto"
          >
            <p className="eyebrow mb-4 lg:text-center">Not sure where to start? Ask my AI ↓</p>
            <ChatInterface />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
