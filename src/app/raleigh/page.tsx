import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SetupCards from '@/components/SetupCards';
import IntakeDemo from '@/components/IntakeDemo';
import WorkProof from '@/components/WorkProof';
import ArticleCard from '@/components/ArticleCard';
import { ARTICLES } from '@/lib/articles';
import { EMAIL, SITE_URL } from '@/lib/site';
import { LOCAL_FAQ, LOCAL_FITS, LOCAL_HREF, LOCAL_LABEL, LOCAL_STEPS, LOCAL_TOWNS, SETUPS } from '@/lib/raleigh';

const TITLE = 'AI Setup for Raleigh Small Businesses';
const DESCRIPTION =
  'Done-for-you AI for small businesses in Raleigh, Cary, Durham and the Triangle: intake and booking assistants, inbox triage, quotes and follow-ups, and small internal tools, built by Raleigh AI engineer Keenan Carroll.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'AI consultant Raleigh',
    'AI automation Raleigh NC',
    'AI for small business Raleigh',
    'AI engineer Raleigh',
    'AI receptionist small business',
    'AI booking assistant',
    'Triangle small business automation',
    'Cary AI consultant',
    'Durham AI consultant',
  ],
  alternates: { canonical: '/raleigh/' },
  openGraph: {
    title: `${TITLE} | Keenan Carroll`,
    description: DESCRIPTION,
    url: '/raleigh/',
    type: 'website',
    images: ['/opengraph-image'],
  },
  twitter: { card: 'summary_large_image', title: `${TITLE} | Keenan Carroll`, description: DESCRIPTION },
};

const LOCAL_ARTICLES = ['ai-setups-for-raleigh-small-businesses', 'what-a-done-for-you-ai-setup-looks-like', 'where-ai-pays-off-in-a-small-business'];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/raleigh/#business`,
      name: 'Keenan Carroll — AI Setup for Raleigh Small Businesses',
      url: `${SITE_URL}/raleigh/`,
      description: DESCRIPTION,
      email: EMAIL,
      address: { '@type': 'PostalAddress', addressLocality: 'Raleigh', addressRegion: 'NC', addressCountry: 'US' },
      areaServed: LOCAL_TOWNS.map((t) => ({ '@type': 'City', name: `${t}, NC` })),
      founder: { '@id': `${SITE_URL}/#person` },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Done-for-you AI setups',
        itemListElement: SETUPS.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, areaServed: 'Raleigh–Durham–Cary, NC' },
          priceSpecification: {
            '@type': 'PriceSpecification',
            minPrice: Number(s.price.replace(/[^0-9]/g, '')),
            priceCurrency: 'USD',
          },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: LOCAL_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

const body = { color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' } as const;
const heading = { fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' } as const;

export default function RaleighPage() {
  const reading = LOCAL_ARTICLES.map((s) => ARTICLES.find((a) => a.slug === s)).filter(Boolean) as typeof ARTICLES;

  return (
    <>
      <Navigation />
      <main className="relative overflow-x-clip pt-36 pb-12">
        <div className="hero-glow" aria-hidden />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          {/* Hero */}
          <div className="pill mb-8">
            <span className="live-dot w-1.5 h-1.5 rounded-full animate-pulse" />
            Taking on Raleigh &amp; Triangle clients
          </div>
          <h1 className="text-[2.4rem] leading-[1.05] sm:text-6xl font-bold tracking-tight max-w-5xl mb-6" style={heading}>
            AI that takes work off your plate, <span className="text-gold-gradient">set up for your Raleigh business</span>.
          </h1>
          <p className="text-lg lg:text-xl leading-relaxed max-w-3xl mb-10" style={body}>
            I&apos;m <span style={{ color: 'var(--cream)' }}>Keenan Carroll</span>, an AI engineer in Raleigh.
            I do contract work for local small businesses: pick the job that eats your week, like answering
            calls and forms, sorting the inbox or chasing quotes, and I set up AI to handle it. You keep
            your tools, your team stays in charge, and setups start at $1,000, with a fixed price agreed before I start.
          </p>
          <div className="flex flex-wrap gap-4 mb-24">
            <a href={LOCAL_HREF} className="btn-solid btn-lg">
              {LOCAL_LABEL}
            </a>
            <a href="#setups" className="btn-ghost btn-lg">
              See what I set up
            </a>
          </div>

          {/* Setups */}
          <section id="setups" className="scroll-mt-24 mb-28">
            <p className="eyebrow eyebrow-rule mb-5">Done-for-you setups</p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-tight leading-[1.12] max-w-4xl mb-6" style={heading}>
              Start with one job. Get it off your desk.
            </h2>
            <p className="text-lg leading-relaxed max-w-3xl mb-14" style={body}>
              Each setup is a small project with a clear finish line. Most businesses start with the one
              that costs them the most hours or the most missed customers.
            </p>
            <SetupCards />
          </section>

          {/* Demo */}
          <section id="demo" className="mb-28 scroll-mt-24">
            <IntakeDemo />
          </section>

          {/* Proof */}
          <section id="proof" className="mb-28 scroll-mt-24">
            <WorkProof />
          </section>

          {/* Who it's for */}
          <section id="who" className="card p-8 lg:p-12 grid lg:grid-cols-[1fr_1.2fr] gap-10 items-center mb-28 scroll-mt-24" data-reveal>
            <div>
              <p className="eyebrow mb-3">Who it&apos;s for</p>
              <h2 className="text-2xl lg:text-3xl font-bold leading-tight" style={heading}>
                Triangle businesses of 1 to 50 people with more work than hands.
              </h2>
              <p className="mt-4 leading-relaxed" style={body}>
                You don&apos;t need to know anything about AI, or want a new system. You need to know your
                business. I bring the rest.
              </p>
            </div>
            <ul className="grid sm:grid-cols-2 gap-4">
              {LOCAL_FITS.map((f) => (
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
          </section>

          {/* How it works */}
          <section id="how" className="mb-28 scroll-mt-24">
            <p className="eyebrow eyebrow-rule mb-5">How it works</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] max-w-4xl mb-14" style={heading}>
              Local, simple, and priced before I start.
            </h2>
            <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {LOCAL_STEPS.map((s, i) => (
                <li key={s.title} className="card p-7" data-reveal>
                  <span
                    className="w-9 h-9 rounded-full inline-flex items-center justify-center text-sm font-bold mb-5"
                    style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--navy-900)', background: 'linear-gradient(135deg, var(--gold-light), var(--gold))' }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-xl font-bold mb-2" style={heading}>
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={body}>
                    {s.body}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Why local */}
          <section id="why-local" className="grid lg:grid-cols-3 gap-6 mb-28 scroll-mt-24">
            {[
              {
                t: 'Someone down the road',
                b: "I live and work in Raleigh. You can meet me, call me, and know who built the thing your customers talk to.",
              },
              {
                t: 'Built by an AI engineer',
                b: 'I build production AI systems and run my own company with a team of AI agents. Your setup gets the same care, at small-business scale.',
              },
              {
                t: 'You stay in charge',
                b: 'You decide what it handles on its own and what comes to you. Anything touching money, a promise or an upset customer goes to a person.',
              },
            ].map((x) => (
              <div key={x.t} className="card p-8" data-reveal>
                <h3 className="text-xl font-bold mb-3" style={{ ...heading, color: 'var(--gold-light)' }}>
                  {x.t}
                </h3>
                <p className="text-sm leading-relaxed" style={body}>
                  {x.b}
                </p>
              </div>
            ))}
          </section>

          {/* FAQ */}
          <section id="faq" className="mb-28 max-w-4xl scroll-mt-24">
            <p className="eyebrow eyebrow-rule mb-5">Questions</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] mb-10" style={heading}>
              What Raleigh business owners ask first.
            </h2>
            <div className="space-y-4">
              {LOCAL_FAQ.map((f) => (
                <details key={f.q} className="card faq-item group p-6">
                  <summary className="flex items-center justify-between gap-6 text-lg font-semibold list-none" style={heading}>
                    {f.q}
                    <span
                      className="text-2xl leading-none transition-transform duration-200 group-open:rotate-45 flex-shrink-0"
                      style={{ color: 'var(--gold)' }}
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-4 leading-relaxed" style={body}>
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Reading */}
          {reading.length > 0 && (
            <section id="reading" className="mb-20 scroll-mt-24">
              <p className="eyebrow eyebrow-rule mb-8">Read first</p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reading.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </section>
          )}

          {/* CTA */}
          <section id="contact" className="cta-panel rounded-3xl p-10 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl lg:text-3xl font-bold mb-2" style={heading}>
                Tell me which job eats your week.
              </h2>
              <p style={body}>
                30 minutes, free, video or coffee in the Triangle. You leave with at least one idea you can
                use, whether or not we work together.
              </p>
            </div>
            <a href={LOCAL_HREF} className="btn-solid btn-lg self-start lg:self-auto">
              {LOCAL_LABEL}
            </a>
          </section>
        </div>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
