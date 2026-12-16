'use client';

import SectionHeader from './SectionHeader';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const SKILL_GROUPS = [
  {
    category: 'AI & ML',
    icon: '⬡',
    skills: [
      'Large Language Models',
      'AI Agents',
      'ReAct Agents',
      'Multi-Agent Systems',
      'Prompt Engineering',
      'RAG (Retrieval-Augmented Generation)',
      'LangChain',
      'Evaluation Frameworks (LLM-as-Judge)',
      'Vector Embeddings',
      'Semantic Search',
      'OpenAI API',
      'Anthropic / Claude API',
      'Claude Code',
      'MCP (Model Context Protocol)',
      'LangSmith',
    ],
  },
  {
    category: 'Automation & Integration',
    icon: '⬡',
    skills: [
      'n8n',
      'Make (Integromat)',
      'Webhook Architecture',
      'Workflow Automation',
      'LangChain Pipelines',
      'Twilio (SMS/Voice)',
      'Resend (email)',
      'API Integrations',
      'Event-Driven Systems',
      'Data Pipelines',
    ],
  },
  {
    category: 'Systems Design',
    icon: '⬡',
    skills: [
      'AI Systems Architecture',
      'Automation Architecture',
      'Prompt Engineering & Guardrails',
      'Evals & Observability',
      'Data Structuring',
      'Workflow Optimization',
      'Rapid Prototyping',
      'Product Thinking',
    ],
  },
  {
    category: 'Development',
    icon: '⬡',
    skills: [
      'Python',
      'TypeScript',
      'JavaScript',
      'Rust',
      'Swift',
      'Kotlin',
      'Next.js',
      'React',
      'FastAPI',
      'Tauri 2',
      'Astro',
      'Streamlit',
      'REST APIs',
      'Git',
      'Full-Stack Prototyping',
    ],
  },
  {
    category: 'Data & Infrastructure',
    icon: '⬡',
    skills: [
      'PostgreSQL',
      'Supabase',
      'SQLite',
      'Redis',
      'ChromaDB',
      'Voyage AI',
      'Tavily',
      'Docker',
      'Railway',
      'Vercel',
      'Cloudflare Pages',
      'Database Design',
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="relative py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader eyebrow="Toolkit" title="The tools behind the work." />

        <div ref={ref} className="grid md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: gi * 0.1, duration: 0.5 }}
              className="card rounded-xl overflow-hidden md:last:odd:col-span-2"
            >
              <div
                className="px-5 py-4 flex items-center gap-2"
                style={{ borderBottom: '1px solid var(--glass-border)' }}
              >
                <span
                  style={{ color: 'var(--gold)', fontSize: '0.6rem' }}
                >
                  {group.icon}
                </span>
                <span
                  className="text-xs tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--gold)' }}
                >
                  {group.category}
                </span>
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, si) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: gi * 0.1 + si * 0.03 }}
                      className="tag"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
