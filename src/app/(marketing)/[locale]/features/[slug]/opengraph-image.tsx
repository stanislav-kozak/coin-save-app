import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';
import { FEATURE_SLUGS, OG_SIZE, OgCard, isFeatureSlug } from '@/modules/landing';
import { LANDING_LOCALE } from '@/shared/lib/route-access';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'CoinSaveKeeper';
export const generateStaticParams = () =>
  FEATURE_SLUGS.map((slug) => ({ locale: LANDING_LOCALE, slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = await getTranslations({ locale: LANDING_LOCALE, namespace: 'landing' });
  const page = isFeatureSlug(slug) ? slug : FEATURE_SLUGS[0];
  return new ImageResponse(
    <OgCard
      eyebrow={t(`pages.${page}.eyebrow`)}
      title={t(`pages.${page}.title`)}
      note={t('hero.note')}
    />,
    OG_SIZE,
  );
}
