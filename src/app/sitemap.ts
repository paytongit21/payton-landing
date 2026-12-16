import type { MetadataRoute } from 'next';

const BASE_URL = 'https://usepayton.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-11-30');

  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '/', changeFrequency: 'daily', priority: 1.0 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/download', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/terms-and-conditions', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.4 },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path === '/' ? '' : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}