import type { Article } from '@/lib/articles';
import { formatDate } from '@/lib/articles';

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <a href={`/articles/${article.slug}/`} className="card card-link p-7 flex flex-col group h-full">
      <div className="flex items-center gap-3 mb-5">
        <span className="tag">{article.tag}</span>
        <span className="text-xs" style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--cream-dim)' }}>
          {article.readMinutes} min read
        </span>
      </div>
      <h3
        className="text-xl font-bold leading-snug mb-3 transition-colors duration-200 group-hover:text-[var(--gold-light)]"
        style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--cream)' }}
      >
        {article.title}
      </h3>
      <p className="text-sm leading-relaxed flex-1 mb-6" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
        {article.description}
      </p>
      <div className="flex items-center justify-between text-xs" style={{ fontFamily: 'var(--font-jetbrains-mono)', color: 'var(--cream-dim)' }}>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
        <span style={{ color: 'var(--gold)' }}>Read →</span>
      </div>
    </a>
  );
}
