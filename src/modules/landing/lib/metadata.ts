import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { BRAND_NAME } from '@/shared/constants/site';
import { LANDING_LOCALE } from '@/shared/lib/route-access';
import type { FeatureSlug } from './content';

function page(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: BRAND_NAME,
      locale: 'en_US',
      url: path,
      title,
      description,
    },
    twitter: { card: 'summary_large_image', title, description },
    robots: { index: true, follow: true },
  };
}

const landing = () => getTranslations({ locale: LANDING_LOCALE, namespace: 'landing' });

/** The landing is served at `/en` (the proxy rewrites a guest's `/en` to `/en/welcome`). */
export async function landingMetadata(): Promise<Metadata> {
  const t = await landing();
  return page(`/${LANDING_LOCALE}`, t('meta.title'), t('meta.description'));
}

export async function featureMetadata(slug: FeatureSlug): Promise<Metadata> {
  const t = await landing();
  return page(
    `/${LANDING_LOCALE}/features/${slug}`,
    t(`pages.${slug}.metaTitle`),
    t(`pages.${slug}.metaDescription`),
  );
}

export async function privacyMetadata(): Promise<Metadata> {
  const t = await landing();
  return page(`/${LANDING_LOCALE}/privacy`, t('privacy.metaTitle'), t('privacy.metaDescription'));
}
