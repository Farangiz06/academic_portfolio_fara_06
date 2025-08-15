
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://your-domain.example';
  const now = new Date().toISOString();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/bio`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/articles`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/achievements`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.5 }
  ];
}
