import type { MetadataRoute } from 'next';
import { FEATURE_SLUGS } from '@/modules/landing';
import { SITE_URL } from '@/shared/constants/site';

/** Only the public marketing pages: the app itself is behind a login. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/en`, changeFrequency: 'weekly', priority: 1 },
    ...FEATURE_SLUGS.map((slug) => ({
      url: `${SITE_URL}/en/features/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/en/privacy`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
