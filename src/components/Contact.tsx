import { BOOK_HREF, BOOK_LABEL, EMAIL, HIRE_HREF, HIRE_LABEL, LINKEDIN } from '@/lib/site';

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="cta-panel rounded-3xl px-8 py-14 lg:px-16 lg:py-20 relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <p className="eyebrow mb-4">Let&apos;s talk</p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-6"
              style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
            >
              Need an AI engineer, or AI in your business?
            </h2>
            <p className="text-lg leading-relaxed mb-10" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
              Hiring for an AI role or project? Send me the job post or brief and I&apos;ll reply with how
              I&apos;d approach it. Running a business? Book a free 30-minute intro call, tell me where
              your week hurts, and you&apos;ll leave with at least one idea you can use.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href={HIRE_HREF} className="btn-solid btn-lg">
                {HIRE_LABEL}
              </a>
              <a href={BOOK_HREF} className="btn-ghost btn-lg">
                {BOOK_LABEL}
              </a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-lg">
                Connect on LinkedIn
              </a>
            </div>
            <p className="text-sm" style={{ color: 'var(--cream-dim)', fontFamily: 'var(--font-body)' }}>
              Prefer email? Write to{' '}
              <a href={`mailto:${EMAIL}`} className="text-link">
                {EMAIL}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
