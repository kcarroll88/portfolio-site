'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

interface Project {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  link?: string;
  linkLabel?: string;
  docs?: { label: string; href: string };
  password?: string;
  status: 'live' | 'in-progress' | 'complete' | 'paused';
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    name: 'WispOS',
    tagline: 'Active AI for your computer',
    description:
      "An OS for your computer built around one agent, Wisper. You ask once; she hands the work to the agent that owns it, keeps it moving while you're away, and comes back to you when it's done or needs your call — over whatever app you're in, or on your phone. WispOS is built around making apps with Wisper: describe the tool, game or agent you want and she builds it, packs it as a .wapp and installs it, and the WispOS App Store is where you share it with everyone else. Mac and Windows, with the AI you already use.",
    stack: ['Tauri 2', 'Rust', 'JavaScript', 'Swift', 'Kotlin', 'Claude Code', 'Astro', 'Cloudflare Pages'],
    link: 'https://wisp-os.com',
    linkLabel: 'wisp-os.com',
    docs: { label: 'Build an app', href: 'https://wisp-os.com/docs/app-store/building-apps/' },
    status: 'in-progress',
    featured: true,
  },
  {
    name: 'hyprmac',
    tagline: 'Tiling Window Manager for macOS',
    description:
      "A native tiling window manager for macOS in the shape of Hyprland — dwindle layout, gaps, a hyprland.conf-style config file, vim keybindings and five workspaces, plus a canvas that paints the desktop beneath your windows. Written in Swift straight against the macOS Accessibility API with no dependencies and no bundled runtime, so the whole window manager ships as a signed, notarized 1 MB app. System Integrity Protection stays on and it asks for one permission instead of five. The first release from WispOS.",
    stack: ['Swift 6', 'AppKit', 'macOS Accessibility API', 'Core Graphics', 'Swift Package Manager'],
    link: 'https://wisp-os.com/download',
    status: 'live',
  },
  {
    name: 'Apex CRM Sales Intelligence',
    tagline: 'RAG-Powered Competitive Intelligence Agent',
    description:
      'A hybrid RAG sales assistant built with LangChain and Claude. Answers competitive questions by searching internal battlecards and playbooks, live web data, or both — depending on what the question needs. Uses a ReAct agent to reason step-by-step and pick the right tool for each query. Includes an LLM-as-judge eval suite scoring answers on relevance, groundedness, and completeness.',
    stack: ['Python', 'LangChain', 'Anthropic Claude', 'Voyage AI', 'ChromaDB', 'Tavily', 'Streamlit', 'Docker', 'Railway'],
    link: 'https://apex-sales-intel-production.up.railway.app',
    password: 'apex2026',
    status: 'live',
  },
  {
    name: 'Meridian Platform',
    tagline: 'Multi-Tenant RAG API',
    description:
      'A production-grade multi-tenant RAG API where each tenant gets isolated document storage, per-tenant rate limiting via Redis sliding window, and full usage tracking with trace IDs. JWT admin auth, hashed API keys for tenants, per-tenant ChromaDB collection namespaces, and LangSmith observability. Load tested to 166 RPS at 0% error rate with infrastructure overhead under 50ms.',
    stack: ['FastAPI', 'PostgreSQL', 'Redis', 'ChromaDB', 'Anthropic Claude', 'Voyage AI', 'LangChain', 'LangSmith', 'Docker', 'Railway'],
    link: 'https://github.com/kcarroll88/meridian-platform',
    status: 'in-progress',
  },
  {
    name: 'Meridian Analytics Intelligence Assistant',
    tagline: 'Dual-Source ReAct Research Agent',
    description:
      'An AI research assistant that routes natural language queries to internal documents or live web search — automatically. Built on the ReAct agent pattern with a visual reasoning trace so you can follow every thought, action, and observation in real time. Combines Voyage AI semantic search over a ChromaDB knowledge base with Tavily web retrieval in a single query.',
    stack: ['Python', 'LangChain', 'Anthropic Claude', 'Voyage AI', 'ChromaDB', 'Tavily', 'Streamlit'],
    link: 'https://github.com/kcarroll88/meridian-ops-intel',
    status: 'live',
  },
  {
    name: 'Nexus Support Assistant',
    tagline: 'RAG-Powered Knowledge Base Q&A',
    description:
      'A support tool that answers questions by searching a knowledge base of PDF documents. Loads docs into a vector database, finds relevant chunks via semantic search, and generates concise answers using Claude — with full source attribution. Built with LangChain, Chroma, Voyage AI embeddings, and Streamlit.',
    stack: ['Python', 'LangChain', 'Anthropic Claude', 'Voyage AI', 'ChromaDB', 'Streamlit', 'pypdf'],
    link: 'https://nexus-support-assistant-azq3guy4xvxbpnpyacswuq.streamlit.app',
    status: 'live',
  },
  {
    name: 'CRM Customer Health Monitor',
    tagline: 'AI-Powered Account Health Scoring Dashboard',
    description:
      'An AI-powered health scoring dashboard for CRM account managers. Claude analyzes each customer account across login activity, support tickets, email engagement, NPS, and sentiment — producing a 1–100 health score, a risk classification (Healthy / Warning / Critical), and specific recommended actions per account. Includes automated daily digest reports and an optional 8am scheduler.',
    stack: ['Python', 'Anthropic Claude', 'Streamlit', 'Resend'],
    link: 'https://crm-customer-health-monitor-gx3eohgt2yw2tczeuunckl.streamlit.app',
    status: 'live',
  },
  {
    name: 'Walker',
    tagline: 'A 2D Walker That Learns to Walk Through Neuroevolution',
    description:
      "A bipedal walker in Gymnasium's BipedalWalker-v3 that teaches itself to walk with no backpropagation, only selection and mutation. Each brain is a 24→16→4 NumPy network; a population of 30 walks, the best 5 elites survive, and the next generation is their copies with Gaussian mutation. Around it sits a headless trainer built to run unattended: it persists every generation so a crash resumes exactly where it stopped, records replays of each champion's walk, and serves the run through a small read-only API. Covered by a 94-test suite. Built as a hands-on way to learn ML engineering; paused for now.",
    stack: ['Python', 'NumPy', 'Gymnasium', 'Box2D', 'FastAPI', 'SQLite', 'pytest', 'Docker'],
    status: 'paused',
  },
];

const STATUS_STYLES = {
  live: { dot: '#28CA41', label: 'Live' },
  'in-progress': { dot: '#FFBD2E', label: 'In Progress' },
  complete: { dot: 'var(--gold)', label: 'Complete' },
  paused: { dot: '#8A8A8A', label: 'Paused' },
};

function FeaturedProject({ project }: { project: Project }) {
  return (
    <div
      className="glass rounded-xl p-8 lg:p-10 relative overflow-hidden group transition-all duration-500"
      style={{ border: '1px solid rgba(201, 150, 58, 0.25)' }}
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none transition-opacity duration-500 opacity-10 group-hover:opacity-20"
        style={{ background: 'var(--gold)', transform: 'translate(30%, -30%)' }}
      />

      <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-start relative z-10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span
              className="text-xs tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--gold)' }}
            >
              Featured Project
            </span>
          </div>
          <h3
            className="text-3xl lg:text-4xl font-bold mb-2"
            style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
          >
            {project.name}
          </h3>
          <p
            className="text-base mb-4"
            style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--gold)' }}
          >
            {project.tagline}
          </p>
          <p
            className="text-base leading-relaxed max-w-xl"
            style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}
          >
            {project.description}
          </p>
        </div>

        <div className="flex flex-col items-end gap-4">
          {/* Status */}
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: STATUS_STYLES[project.status].dot }}
            />
            <span
              className="text-xs"
              style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--cream-muted)' }}
            >
              {STATUS_STYLES[project.status].label}
            </span>
          </div>

          {/* Link */}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {project.linkLabel ?? 'Visit'}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-3.5 h-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </a>
          )}

          {/* Docs */}
          {project.docs && (
            <a
              href={project.docs.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost w-full flex items-center justify-center gap-2"
            >
              {project.docs.label}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-3.5 h-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </a>
          )}

          {/* Password */}
          {project.password && (
            <div className="text-right">
              <span
                className="text-xs tracking-widest uppercase block mb-1"
                style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--cream-muted)' }}
              >
                Demo password
              </span>
              <span
                className="text-sm px-3 py-1 rounded"
                style={{
                  fontFamily: 'var(--font-jetbrains-mono)',
                  color: 'var(--gold)',
                  background: 'rgba(201, 150, 58, 0.1)',
                  border: '1px solid rgba(201, 150, 58, 0.2)',
                }}
              >
                {project.password}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Stack */}
      <div className="flex flex-wrap gap-2 mt-6 relative z-10">
        {project.stack.map((tech) => (
          <span key={tech} className="tag">{tech}</span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.1 }}
      className="glass rounded-xl p-6 flex flex-col gap-4 group transition-all duration-300 relative overflow-hidden"
      style={{
        border: hovered ? '1px solid rgba(201, 150, 58, 0.3)' : '1px solid var(--glass-border-subtle)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: STATUS_STYLES[project.status].dot }}
            />
            <span
              className="text-xs"
              style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--cream-dim)', fontSize: '0.65rem' }}
            >
              {STATUS_STYLES[project.status].label}
            </span>
          </div>
          <h3
            className="text-xl font-bold"
            style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
          >
            {project.name}
          </h3>
          <p
            className="text-xs mt-1"
            style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--gold)' }}
          >
            {project.tagline}
          </p>
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 transition-colors duration-200 mt-1"
            style={{ color: hovered ? 'var(--gold)' : 'var(--cream-dim)' }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </a>
        )}
      </div>

      <p
        className="text-sm leading-relaxed flex-1"
        style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}
      >
        {project.description}
      </p>

      {project.password && (
        <div className="flex items-center gap-2">
          <span
            className="text-xs tracking-widest uppercase"
            style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--cream-dim)', fontSize: '0.65rem' }}
          >
            Demo password
          </span>
          <span
            className="text-xs px-2 py-0.5 rounded"
            style={{
              fontFamily: 'var(--font-jetbrains-mono)',
              color: 'var(--gold)',
              background: 'rgba(201, 150, 58, 0.1)',
              border: '1px solid rgba(201, 150, 58, 0.2)',
            }}
          >
            {project.password}
          </span>
        </div>
      )}

      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span key={tech} className="tag" style={{ fontSize: '0.65rem', padding: '0.2rem 0.5rem' }}>
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const featured = PROJECTS.find((p) => p.featured)!;
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-28 lg:pl-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-16">
        <div className="flex items-center gap-4 mb-12">
          <span className="section-number hidden sm:inline">02 / PROJECTS</span>
          <div className="w-8 h-px hidden sm:block" style={{ background: 'var(--glass-border)' }} />
          <h2
            className="text-3xl lg:text-4xl font-bold"
            style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
          >
            What I&apos;ve Built
          </h2>
          <div className="flex-1 h-px" style={{ background: 'var(--glass-border)' }} />
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <FeaturedProject project={featured} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
