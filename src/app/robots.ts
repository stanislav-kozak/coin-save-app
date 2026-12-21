import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/shared/constants/site';

/** Crawl the marketing pages; keep bots out of the API and the signed-in app. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/socket.io/',
        '/uk/',
        '/en/s/',
        '/en/onboarding',
        '/en/invitations/',
        '/en/styleguide',
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
