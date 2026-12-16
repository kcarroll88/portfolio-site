import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ArticleCard from '@/components/ArticleCard';
import { ARTICLES, formatDate, getArticle } from '@/lib/articles';
import { BOOK_HREF, BOOK_LABEL, SITE_URL } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getArticle(params.slug);
  if (!article) return {};
  const url = `/articles/${article.slug}/`;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.description,
      url,
      type: 'article',
      publishedTime: article.date,
      authors: ['Keenan Carroll'],
      images: ['/opengraph-image'],
    },
    twitter: { card: 'summary_large_image', title: article.title, description: article.description },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  const more = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    author: { '@type': 'Person', name: 'Keenan Carroll', url: SITE_URL },
    publisher: { '@type': 'Person', name: 'Keenan Carroll', url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/articles/${article.slug}/`,
  };

  return (
    <>
      <Navigation />
      <main className="relative pt-36 pb-12">
        <div className="hero-glow" aria-hidden />
        <article className="max-w-3xl mx-auto px-6 relative">
          <a href="/articles/" className="text-link text-sm">
            ← All articles
          </a>
          <div className="flex flex-wrap items-center gap-3 mt-8 mb-6">
            <span className="tag">{article.tag}</span>
            <span className="text-xs" style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--cream-dim)' }}>
              <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.readMinutes} min read
            </span>
          </div>
          <h1
            className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-6"
            style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
          >
            {article.title}
          </h1>
          <p className="text-xl leading-relaxed mb-10" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
            {article.description}
          </p>
          <div className="flex items-center gap-3 pb-10 mb-10" style={{ borderBottom: '1px solid var(--glass-border-subtle)' }}>
            <span
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--navy-900)', background: 'linear-gradient(135deg, var(--gold-light), var(--gold))' }}
            >
              KC
            </span>
            <div className="text-sm leading-tight" style={{ fontFamily: 'var(--font-body)' }}>
              <p style={{ color: 'var(--cream)' }}>Keenan Carroll</p>
              <p style={{ color: 'var(--cream-dim)' }}>AI engineer &amp; consultant, Raleigh NC</p>
            </div>
          </div>

          <div className="prose-article">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.body}</ReactMarkdown>
          </div>

          <aside className="cta-panel rounded-2xl p-8 lg:p-10 mt-16">
            <p className="eyebrow mb-3">Work with me</p>
            <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}>
              Want help putting this to work in your business?
            </h2>
            <p className="mb-6 leading-relaxed" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
              I help small businesses find where AI saves real hours, then build it and train the team.
              Start with a free 30-minute call.
            </p>
            <a href={BOOK_HREF} className="btn-solid btn-lg">
              {BOOK_LABEL}
            </a>
          </aside>
        </article>

        <section className="max-w-7xl mx-auto px-6 lg:px-12 mt-24">
          <h2 className="eyebrow mb-6">Keep reading</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {more.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
