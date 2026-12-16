'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { BOOK_HREF } from '@/lib/site';

const SERVICES = [
  {
    n: '01',
    title: 'AI Opportunity Audit',
    lead: 'Find out where AI pays off before you spend a dollar on tools.',
    points: [
      'A working session on how your week actually runs',
      'Every recurring task scored on hours, risk and readiness',
      'A ranked plan: your top 3 wins, what each saves, what to skip',
    ],
    href: '/articles/what-an-ai-audit-looks-like/',
  },
  {
    n: '02',
    title: 'Workflow Automation',
    lead: 'Stop copying, pasting and retyping between tools.',
    points: [
      'Inbox triage, lead intake and follow-ups that run themselves',
      'Quotes, invoices and reports drafted from the data you already have',
      'Connected to the apps you use today: email, CRM, sheets, calendars',
    ],
    href: '/articles/automation-vs-ai-agents/',
  },
  {
    n: '03',
    title: 'Custom AI Agents & Assistants',
    lead: 'AI that knows your business and does real work, safely.',
    points: [
      'Assistants that answer from your own documents and policies',
      'Agents that research, draft and route, with a person approving',
      'Built, tested on your real work, and documented',
    ],
    href: '/articles/ai-that-answers-from-your-documents/',
  },
  {
    n: '04',
    title: 'Team Training & Enablement',
    lead: 'Tools only pay off when people use them.',
    points: [
      'Hands-on sessions built around your team’s own tasks',
      'Simple playbooks for everyday AI use and its limits',
      'Rollout support, so new habits stick past week one',
    ],
    href: '/articles/a-30-day-ai-rollout-for-a-small-team/',
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="Services"
          title={
            <>
              Your business, rebuilt around <span className="text-gold-gradient">what AI does best</span>.
            </>
          }
          intro="Most small businesses don't need an AI strategy deck. They need someone to find the hours being lost every week, build the fix, and make sure the team actually uses it. That's what I do, start to finish."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="card p-8 flex flex-col"
            >
              <div className="flex items-baseline justify-between mb-6">
                <span
                  className="text-sm"
                  style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--gold)' }}
                >
                  {s.n}
                </span>
              </div>
              <h3
                className="text-2xl font-bold mb-2"
                style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
              >
                {s.title}
              </h3>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
                {s.lead}
              </p>
              <ul className="space-y-3 mb-8 flex-1">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--gold)' }}>
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
              <a href={s.href} className="text-link text-sm self-start">
                Read more →
              </a>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
          <a href={BOOK_HREF} className="btn-solid btn-lg">
            Talk through your business
          </a>
          <p className="text-sm" style={{ color: 'var(--cream-dim)', fontFamily: 'var(--font-body)' }}>
            30 minutes, no cost, no pitch deck. You leave with at least one idea you can use.
          </p>
        </div>
      </div>
    </section>
  );
}
