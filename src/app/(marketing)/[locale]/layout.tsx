import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { Inter } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { MarketingProviders, REVEAL_SCRIPT } from '@/modules/landing';
import { SITE_URL } from '@/shared/constants/site';
import { CONSENT_SCRIPT } from '@/shared/lib/analytics';
import { cn } from '@/shared/lib/utils';
import { Analytics, ConsentBanner } from '@/shared/ui/analytics';
import { LANDING_LOCALE } from '@/shared/lib/route-access';
import '../../globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  appleWebApp: { capable: true, title: 'CoinSave', statusBarStyle: 'default' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fdfbf9' },
    { media: '(prefers-color-scheme: dark)', color: '#1c1917' },
  ],
};

export const generateStaticParams = () => [{ locale: LANDING_LOCALE }];

/**
 * The public, English-only marketing site's own root layout: the app's providers and translations
 * would add ~100 KB the landing never uses. The pages render their copy on the server; the client
 * only needs the theme button's and the consent banner's labels.
 */
export default async function MarketingLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (locale !== LANDING_LOCALE) notFound();
  setRequestLocale(locale);
  const { shell, consent } = await getMessages();
  const clientMessages = {
    shell: { theme: shell.theme, themeLight: shell.themeLight, themeDark: shell.themeDark },
    consent,
  };

  return (
    // In-page links (Features, See how it works) glide to their section; reduced motion jumps.
    // `data-scroll-behavior`: page-to-page navigations still start at the top at once (Next 16).
    <html
      lang={locale}
      className={cn(inter.variable, 'motion-safe:scroll-smooth')}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Before the body is parsed, so content waiting to be revealed never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: CONSENT_SCRIPT }} />
      </head>
      <body>
        <NextIntlClientProvider messages={clientMessages}>
          <MarketingProviders>{children}</MarketingProviders>
          <ConsentBanner />
          <Analytics />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
