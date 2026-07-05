import { MetadataRoute } from 'next';
import { PAGES_DB } from '@/lib/content-db';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://slabform.com';

  // Base static pages
  const staticPaths = [
    '',
    '/about',
    '/about/our-engineering-standards',
    '/about/sustainability',
    '/careers',
    '/products',
    '/services',
    '/use-cases',
    '/resources',
    '/resources/slab-formwork-calculator',
    '/coverage-area',
    '/get-a-quote',
    '/faq',
  ];

  const staticEntries = staticPaths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1.0 : 0.8,
  }));

  // Dynamic pages from PAGES_DB keys
  const dynamicEntries = Object.keys(PAGES_DB)
    .filter((key) => {
      // Filter out base folders or specific pages that are already statically included
      return !staticPaths.includes(`/${key}`);
    })
    .map((key) => ({
      url: `${baseUrl}/${key}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));

  return [...staticEntries, ...dynamicEntries];
}
