import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { FEATURE_SLUGS, FeaturePage, featureMetadata, isFeatureSlug } from '@/modules/landing';
import { LANDING_LOCALE } from '@/shared/lib/route-access';

export const dynamicParams = false;
export const generateStaticParams = () =>
  FEATURE_SLUGS.map((slug) => ({ locale: LANDING_LOCALE, slug }));

export async function generateMetadata({ params }: PageProps<'/[locale]/features/[slug]'>) {
  const { slug } = await params;
  return isFeatureSlug(slug) ? featureMetadata(slug) : {};
}

export default async function Page({ params }: PageProps<'/[locale]/features/[slug]'>) {
  const { locale, slug } = await params;
  if (locale !== LANDING_LOCALE || !isFeatureSlug(slug)) notFound();
  setRequestLocale(locale);
  return <FeaturePage slug={slug} />;
}
