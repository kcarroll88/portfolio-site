import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ArticleCard from '@/components/ArticleCard';
import { ARTICLES, ARTICLE_TAGS } from '@/lib/articles';
import { BOOK_HREF, BOOK_LABEL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Articles on AI for small business',
  description:
    'Practical articles on AI consulting, automation, AI agents and AI engineering for small businesses, from Keenan Carroll.',
  alternates: { canonical: '/articles/' },
  openGraph: {
    title: 'Articles on AI for small business | Keenan Carroll',
    description: 'Practical AI, written for people who run businesses.',
    url: '/articles/',
    type: 'website',
    images: ['/opengraph-image'],
  },
};

export default function ArticlesIndex() {
  return (
    <>
      <Navigation />
      <main className="relative overflow-x-clip pt-36 pb-20">
        <div className="hero-glow" aria-hidden />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          <p className="eyebrow mb-4">Articles</p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] max-w-4xl mb-6"
            style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
          >
            Practical AI, written for people who <span className="text-gold-gradient">run businesses</span>.
          </h1>
          <p className="text-lg leading-relaxed max-w-2xl mb-16" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
            What I&apos;m building, what I&apos;ve learned shipping AI systems, and how small businesses can
            put AI to work without the hype.
          </p>

          {ARTICLE_TAGS.map((tag) => {
            const list = ARTICLES.filter((a) => a.tag === tag);
            if (!list.length) return null;
            return (
              <section key={tag} className="mb-16">
                <h2
                  className="text-sm tracking-[0.2em] uppercase mb-6"
                  style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--gold)' }}
                >
                  {tag}
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {list.map((a) => (
                    <ArticleCard key={a.slug} article={a} />
                  ))}
                </div>
              </section>
            );
          })}

          <div className="cta-panel rounded-3xl p-10 lg:p-14 mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold mb-2" style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}>
                Want this applied to your business?
              </h2>
              <p style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
                A 30-minute call is enough to find your first win.
              </p>
            </div>
            <a href={BOOK_HREF} className="btn-solid btn-lg self-start lg:self-auto">
              {BOOK_LABEL}
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
