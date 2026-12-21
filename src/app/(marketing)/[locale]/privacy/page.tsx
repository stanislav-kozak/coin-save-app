import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { PrivacyPage, privacyMetadata } from '@/modules/landing';
import { LANDING_LOCALE } from '@/shared/lib/route-access';

export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: LANDING_LOCALE }];
export const generateMetadata = privacyMetadata;

export default async function Page({ params }: PageProps<'/[locale]/privacy'>) {
  const { locale } = await params;
  if (locale !== LANDING_LOCALE) notFound();
  setRequestLocale(locale);
  return <PrivacyPage />;
}
