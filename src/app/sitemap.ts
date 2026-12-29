import type { MetadataRoute } from 'next';
import projects from '@/data/projects';
import { siteConfig } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projects.map(({ slug }) => ({
      url: `${siteConfig.url}/projects/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: `${siteConfig.url}/resume`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];
}
