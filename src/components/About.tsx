'use client';

import SectionHeader from './SectionHeader';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const FOCUS_AREAS = [
  { icon: '⬡', label: 'AI Consulting', desc: 'Finding where AI pays off in your business, and what to skip' },
  { icon: '⬡', label: 'Automation', desc: 'Inbox, intake, quotes and reports that run themselves' },
  { icon: '⬡', label: 'AI Agents', desc: 'Assistants and agents that do real work, with a person in charge' },
  { icon: '⬡', label: 'Enablement', desc: 'Training teams so the tools actually get used' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader eyebrow="About" title="An engineer who understands how businesses actually run." />

        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-20"
        >
          {/* Bio */}
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-lg leading-relaxed"
              style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}
            >
              I&apos;m an AI engineer who works with a team of AI agents. Companies bring me on as a
              contractor to build with AI, and I help small businesses put it to work: finding the
              tasks that eat the most hours, building the{' '}
              <span style={{ color: 'var(--cream)' }}>automations, agents and assistants</span> that
              take them over, and making sure the team trusts and uses them. I care about systems
              that work in production, not demos that look good in a meeting.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-lg leading-relaxed"
              style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}
            >
              Before AI engineering I spent years in{' '}
              <span style={{ color: 'var(--gold)' }}>enterprise SaaS</span> — first as a Tier III
              Technical Engineer, then as an Enablement Manager at WalkMe, now acquired by SAP. That
              background gives me something most AI engineers don&apos;t have: I know how software
              actually gets adopted, where it breaks, and what it takes to get a team to change how
              they work.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-lg leading-relaxed"
              style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}
            >
              Today I run my own company on a team of AI agents and I&apos;m building{' '}
              <span style={{ color: 'var(--cream)' }}>WispOS Desktop</span>, an AI desktop where the
              work happens in front of you. Everything I recommend to clients, I use myself first.
              Based in Raleigh, NC, working with businesses anywhere.
            </motion.p>
          </div>

          {/* Terminal-style focus card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="glass rounded-xl overflow-hidden"
          >
            {/* Card header */}
            <div
              className="px-4 py-3 flex items-center gap-2"
              style={{ borderBottom: '1px solid var(--glass-border)' }}
            >
              <span
                className="text-xs tracking-widest uppercase"
                style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--gold)' }}
              >
                $ focus.areas
              </span>
            </div>

            {/* Focus items */}
            <div className="p-4 space-y-4">
              {FOCUS_AREAS.map((area, i) => (
                <motion.div
                  key={area.label}
                  initial={{ opacity: 0, x: 12 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex gap-3"
                >
                  <span style={{ color: 'var(--gold)', fontSize: '0.6rem', marginTop: '4px' }}>
                    {area.icon}
                  </span>
                  <div>
                    <p
                      className="text-sm font-medium mb-0.5"
                      style={{ color: 'var(--cream)', fontFamily: 'var(--font-jetbrains-mono)' }}
                    >
                      {area.label}
                    </p>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}
                    >
                      {area.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Status bar */}
            <div
              className="px-4 py-2.5 flex items-center gap-2"
              style={{ borderTop: '1px solid var(--glass-border)' }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: '#28CA41' }}
              />
              <span className="flex flex-col">
                <span
                  className="text-xs"
                  style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--cream-dim)' }}
                >
                  currently building
                </span>
                <span
                  className="text-xs"
                  style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--cream)' }}
                >
                  WispOS Desktop
                </span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
