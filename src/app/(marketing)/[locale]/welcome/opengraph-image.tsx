import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';
import { OG_SIZE, OgCard } from '@/modules/landing';
import { LANDING_LOCALE } from '@/shared/lib/route-access';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const generateStaticParams = () => [{ locale: LANDING_LOCALE }];

export async function generateImageMetadata() {
  const t = await getTranslations({ locale: LANDING_LOCALE, namespace: 'landing' });
  return [{ id: 'og', alt: t('meta.ogAlt'), size: OG_SIZE, contentType }];
}

export default async function Image() {
  const t = await getTranslations({ locale: LANDING_LOCALE, namespace: 'landing' });
  return new ImageResponse(
    <OgCard
      eyebrow={t('hero.eyebrow')}
      title={`${t('hero.title')} ${t('hero.titleAccent')}`}
      note={t('hero.note')}
    />,
    OG_SIZE,
  );
}
