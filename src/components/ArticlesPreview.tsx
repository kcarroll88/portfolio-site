import SectionHeader from './SectionHeader';
import ArticleCard from './ArticleCard';
import { ARTICLES } from '@/lib/articles';

export default function ArticlesPreview() {
  const picks = ARTICLES.slice(0, 3);
  return (
    <section id="articles" className="relative py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeader
            eyebrow="Articles"
            title="Practical AI, written for people who run businesses."
            intro="What I'm building, what I've learned, and how to put AI to work without the hype."
          />
          <a href="/articles/" className="btn-ghost mb-14 self-start lg:self-end whitespace-nowrap">
            All articles →
          </a>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {picks.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </div>
    </section>
  );
}
