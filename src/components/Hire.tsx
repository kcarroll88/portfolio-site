'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { HIRE_HREF, HIRE_LABEL } from '@/lib/site';

// Ways a company can bring me on. No rates here on purpose: they're agreed on a call.
const SHAPES = [
  {
    title: 'Embedded AI engineer',
    lead: 'I join your team on contract, part-time or full-time.',
    points: [
      'Work in your repo, your tickets and your chat, like any engineer',
      'Ship LLM features, agents and internal tools on your roadmap',
      'Weekly written updates: what shipped, what is next, what is blocked',
    ],
  },
  {
    title: 'Fixed-scope build',
    lead: 'One clearly defined AI system, built and handed over.',
    points: [
      'An agent, a document assistant (RAG) or an automation pipeline',
      'Scoped up front with a clear finish line',
      'Tested on your real work, documented, and handed to your team',
    ],
  },
  {
    title: 'Fractional AI lead',
    lead: 'A few hours a week of senior AI direction.',
    points: [
      'Decide where AI goes first and what to leave alone',
      'Review what your team or vendors build',
      'Train your people to use and run it day to day',
    ],
  },
];

// How one person covers a team's worth of work. Each line is how I actually run my own company.
const HOW = [
  {
    title: 'Agents work in parallel',
    body: 'I run a team of AI agents, each owning one area: code, research, writing, planning. While one builds, another drafts and another checks.',
  },
  {
    title: 'I make the calls',
    body: 'Agents do the typing. I set direction, review every result and decide what ships. Nothing irreversible goes out without a person saying yes.',
  },
  {
    title: 'Proof before "done"',
    body: 'Work is not finished until it has been built, tested and checked the way you would actually use it, not just claimed.',
  },
  {
    title: 'Everything is written down',
    body: 'Decisions, notes and handover docs are kept as I go, so your team can pick up the work without me.',
  },
];

const HAND_ME = [
  'LLM features inside your product',
  'AI agents for internal work',
  'Assistants that answer from your docs (RAG)',
  'Workflow automation across your tools',
  'Prototypes, demos and proofs of concept',
  'Evaluations, testing and load testing',
  'Docs, playbooks and team training',
  'Claude, OpenAI, Python, TypeScript, Next.js',
];

export default function Hire() {
  return (
    <section id="hire" className="relative py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="Hire an AI contractor"
          title={
            <>
              Hire one engineer. <span className="text-gold-gradient">Get the output of a small team.</span>
            </>
          }
          intro="Companies are hiring AI contractors who bring their own AI and cover work that used to need several people. That's how I already work: I build with a team of AI agents and stay accountable for every result. Bring me in for a role, a project, or a few hours a week."
        />

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {SHAPES.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="card p-8 flex flex-col"
            >
              <h3
                className="text-2xl font-bold mb-2"
                style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
              >
                {s.title}
              </h3>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
                {s.lead}
              </p>
              <ul className="space-y-3 flex-1">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="flex gap-3 text-sm leading-relaxed"
                    style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--gold)' }}>
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="card p-8 lg:p-12 mb-12">
          <p className="eyebrow mb-3">How one person covers a team&apos;s work</p>
          <h3
            className="text-2xl lg:text-3xl font-bold leading-tight mb-8 max-w-3xl"
            style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
          >
            It isn&apos;t working longer hours. It&apos;s working with agents, with a person in charge.
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {HOW.map((h) => (
              <div key={h.title}>
                <h4 className="text-lg font-semibold mb-2" style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--gold-light)' }}>
                  {h.title}
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
                  {h.body}
                </p>
              </div>
            ))}
          </div>
          <p className="eyebrow mb-4">What you can hand me</p>
          <ul className="flex flex-wrap gap-3">
            {HAND_ME.map((t) => (
              <li
                key={t}
                className="rounded-full px-4 py-2 text-sm"
                style={{
                  background: 'rgba(var(--accent-rgb), 0.06)',
                  border: '1px solid rgba(var(--accent-rgb), 0.15)',
                  color: 'var(--cream)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
          <a href={HIRE_HREF} className="btn-solid btn-lg">
            {HIRE_LABEL}
          </a>
          <a href="/articles/hiring-an-ai-contractor/" className="btn-ghost btn-lg">
            How I work as a contractor
          </a>
          <p className="text-sm max-w-sm" style={{ color: 'var(--cream-dim)', fontFamily: 'var(--font-body)' }}>
            Remote from Raleigh, NC. Send the job post or project brief and I&apos;ll reply with how I&apos;d
            approach it.
          </p>
        </div>
      </div>
    </section>
  );
}
