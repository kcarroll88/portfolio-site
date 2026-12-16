'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const STEPS = [
  {
    title: 'Discover',
    time: 'Week 1',
    body: 'We map how your week really runs: the inbox, the forms, the spreadsheets, the handoffs. I find where the hours go.',
  },
  {
    title: 'Plan',
    time: 'Week 1–2',
    body: 'You get a short, ranked plan: the top wins, what each saves, what it costs to build, and what to leave alone.',
  },
  {
    title: 'Build',
    time: 'Weeks 2–4',
    body: 'I build the first system and run it next to your team on real work until it earns their trust.',
  },
  {
    title: 'Hand over',
    time: 'Ongoing',
    body: 'Training, a plain-English guide, and measured results. Then we pick the next win, if you want one.',
  },
];

const FITS = [
  'Service businesses buried in email, quotes and scheduling',
  'Teams that retype the same data into three different tools',
  'Owners who are the bottleneck because the know-how lives in their head',
  'Anyone who tried ChatGPT and wondered “now what?”',
];

export default function Process() {
  return (
    <section id="process" className="relative py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="How it works"
          title="From “we should do something with AI” to a system your team uses."
          intro="A clear four-step engagement. One working win first, measured, before anything bigger."
        />

        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {STEPS.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative card p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{
                    fontFamily: 'var(--font-space-grotesk)',
                    color: 'var(--navy-900)',
                    background: 'linear-gradient(135deg, var(--gold-light), var(--gold))',
                  }}
                >
                  {i + 1}
                </span>
                <span className="text-xs tracking-widest uppercase" style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--cream-dim)' }}>
                  {s.time}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}>
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
                {s.body}
              </p>
            </motion.li>
          ))}
        </ol>

        <div className="card p-8 lg:p-12 grid lg:grid-cols-[1fr_1.2fr] gap-10 items-center">
          <div>
            <p className="eyebrow mb-3">Who I work with</p>
            <h3 className="text-2xl lg:text-3xl font-bold leading-tight" style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}>
              Small businesses and teams of 2–50 with more work than hands.
            </h3>
            <p className="mt-4 leading-relaxed" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
              You don&apos;t need to know anything about AI. You need to know your business. I bring
              the rest.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-4">
            {FITS.map((f) => (
              <li
                key={f}
                className="rounded-lg p-4 text-sm leading-relaxed"
                style={{
                  background: 'rgba(var(--accent-rgb), 0.06)',
                  border: '1px solid rgba(var(--accent-rgb), 0.15)',
                  color: 'var(--cream)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
