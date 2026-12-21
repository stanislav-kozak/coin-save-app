import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { LandingPage, landingMetadata } from '@/modules/landing';
import { LANDING_LOCALE } from '@/shared/lib/route-access';

// The marketing site is English only; a guest's `/en` is served from here (see src/proxy.ts).
export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: LANDING_LOCALE }];
export const generateMetadata = landingMetadata;

export default async function WelcomePage({ params }: PageProps<'/[locale]/welcome'>) {
  const { locale } = await params;
  if (locale !== LANDING_LOCALE) notFound();
  setRequestLocale(locale);
  return <LandingPage />;
}
