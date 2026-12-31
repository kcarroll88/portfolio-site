import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/lib/articles';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const dates = ARTICLES.map((a) => a.date).sort();
  const latest = dates[dates.length - 1];
  return [
    { url: `${SITE_URL}/`, lastModified: latest, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/raleigh/`, lastModified: latest, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/articles/`, lastModified: latest, changeFrequency: 'weekly', priority: 0.8 },
    ...ARTICLES.map((a) => ({
      url: `${SITE_URL}/articles/${a.slug}/`,
      lastModified: a.date,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
