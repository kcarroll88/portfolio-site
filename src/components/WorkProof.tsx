import { WORK_PROOF } from '@/lib/raleigh';

// Proof from the day job, written generally: what was built and how it maps to a
// small business. No employer, client, product or internal specifics.
export default function WorkProof() {
  return (
    <div>
      <p className="eyebrow mb-3">What I&apos;ve already built</p>
      <h3 className="text-2xl lg:text-3xl font-bold leading-tight mb-3 max-w-3xl" style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}>
        The same kind of work, done at enterprise scale.
      </h3>
      <p className="leading-relaxed mb-10 max-w-3xl" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
        I&apos;m new to taking on local clients, so here is the work I&apos;ve done inside a large software company,
        described in general terms (the details belong to them).
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        {WORK_PROOF.map((w) => (
          <article key={w.title} className="card p-7 flex flex-col" data-reveal>
            <h4 className="text-lg font-bold mb-2" style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}>
              {w.title}
            </h4>
            <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
              {w.body}
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--gold-light)', fontFamily: 'var(--font-body)' }}>
              {w.local}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
