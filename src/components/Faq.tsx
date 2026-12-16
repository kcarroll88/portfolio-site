import SectionHeader from './SectionHeader';
import { FAQ } from '@/lib/faq';

export default function Faq() {
  return (
    <section id="faq" className="relative py-28 scroll-mt-16">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <SectionHeader eyebrow="Questions" title="Common questions" center />
        <div className="space-y-4">
          {FAQ.map((item) => (
            <details key={item.q} className="card faq-item group p-6">
              <summary
                className="flex items-center justify-between gap-6 text-lg font-semibold list-none"
                style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
              >
                {item.q}
                <span
                  className="text-2xl leading-none transition-transform duration-200 group-open:rotate-45 flex-shrink-0"
                  style={{ color: 'var(--gold)' }}
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <p className="mt-4 leading-relaxed" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
