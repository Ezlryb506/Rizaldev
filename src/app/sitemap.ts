import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{ path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }> = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: 'projects', priority: 0.85, changeFrequency: 'weekly' },
    { path: 'services', priority: 0.85, changeFrequency: 'weekly' },
  ];

  const now = new Date();

  return routes.map(({ path, priority, changeFrequency }) => {
    const base = path ? `${SITE_URL}/${path}` : `${SITE_URL}/`;
    return {
      url: base,
      lastModified: now,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          en: `${base}?lang=en`,
          id: `${base}?lang=id`,
        },
      },
    };
  });
}
