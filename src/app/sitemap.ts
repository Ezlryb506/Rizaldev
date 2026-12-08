import type { MetadataRoute } from 'next';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{ path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }> = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: 'projects', priority: 0.85, changeFrequency: 'weekly' },
    { path: 'services', priority: 0.85, changeFrequency: 'weekly' },
  ];

  const now = new Date();

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: path ? `${SITE_URL}/${path}` : `${SITE_URL}/`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
