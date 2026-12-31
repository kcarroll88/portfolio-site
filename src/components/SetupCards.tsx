import { PRICE_FOOTNOTE, SETUPS } from '@/lib/raleigh';

// The four done-for-you setups, shared by the home-page Raleigh section and /raleigh/.
export default function SetupCards() {
  return (
    <>
    <div className="grid md:grid-cols-2 gap-6">
      {SETUPS.map((s, i) => (
        <article key={s.title} className="card p-8 flex flex-col" data-reveal>
          <span className="text-sm mb-5" style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--gold)' }}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}>
            {s.title}
          </h3>
          <p className="mb-6 leading-relaxed" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
            {s.lead}
          </p>
          <ul className="space-y-3 flex-1">
            {s.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm leading-relaxed" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--gold)' }} aria-hidden="true">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-7 pt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1" style={{ borderTop: '1px solid var(--glass-border)' }}>
            <span className="text-xl font-bold" style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}>
              {s.price}
            </span>
            <span className="text-xs" style={{ color: 'var(--cream-dim)', fontFamily: 'var(--font-body)' }}>
              {s.priceNote}
            </span>
          </p>
        </article>
      ))}
    </div>
    <p className="mt-5 text-xs leading-relaxed max-w-3xl" style={{ color: 'var(--cream-dim)', fontFamily: 'var(--font-body)' }}>
      {PRICE_FOOTNOTE}
    </p>
    </>
  );
}
