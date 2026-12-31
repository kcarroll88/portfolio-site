import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Raleigh from '@/components/Raleigh';
import Hire from '@/components/Hire';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Projects from '@/components/Projects';
import ArticlesPreview from '@/components/ArticlesPreview';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { FAQ } from '@/lib/faq';
import { EMAIL, GITHUB, LINKEDIN, SITE_DESCRIPTION, SITE_URL } from '@/lib/site';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#business`,
      name: 'Keenan Carroll — AI Engineering & Consulting',
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      email: EMAIL,
      areaServed: ['Raleigh, NC', 'Cary, NC', 'Durham, NC', 'Apex, NC', 'Wake Forest, NC', 'Chapel Hill, NC', 'United States'],
      address: { '@type': 'PostalAddress', addressLocality: 'Raleigh', addressRegion: 'NC', addressCountry: 'US' },
      founder: { '@id': `${SITE_URL}/#person` },
      knowsAbout: ['AI engineering', 'AI contracting', 'AI consulting', 'Workflow automation', 'AI agents', 'Retrieval-augmented generation', 'AI training for teams'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'AI contracting and consulting services',
        itemListElement: [
          'Contract AI Engineer (embedded)',
          'Fixed-scope AI build',
          'Fractional AI lead',
          'Done-for-you AI setup for Raleigh small businesses',
          'AI Opportunity Audit',
          'Workflow Automation',
          'Custom AI Agents & Assistants',
          'Team Training & Enablement',
        ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
      },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Keenan Carroll',
      jobTitle: 'AI Engineer, Contractor & Consultant',
      url: SITE_URL,
      sameAs: [LINKEDIN, GITHUB],
      address: { '@type': 'PostalAddress', addressLocality: 'Raleigh', addressRegion: 'NC', addressCountry: 'US' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <Navigation />

      {/* On mobile: fixed scroll container with clip-path locks the clipping boundary
          to the viewport regardless of scroll position */}
      <div id="scroll-root">
        <main className="relative">
          <Hero />
          <Raleigh />
          <Hire />
          <Services />
          <Process />
          <Projects />
          <ArticlesPreview />
          <About />
          <Experience />
          <Skills />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
