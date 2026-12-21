import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { Inter } from 'next/font/google';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/shared/i18n/routing';
import { SITE_URL } from '@/shared/constants/site';
import { AppProviders } from '@/shared/providers/app-providers';
import { CONSENT_SCRIPT } from '@/shared/lib/analytics';
import '../../globals.css';

const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-inter' });

export const metadata: Metadata = {
  // Canonical URLs and social images resolve against the public origin.
  metadataBase: new URL(SITE_URL),
  title: 'CoinSaveKeeper',
  // Home-screen app on iPhone (the icon is app/apple-icon.tsx).
  appleWebApp: { capable: true, title: 'CoinSave', statusBarStyle: 'default' },
};

// Edge-to-edge on phones; the header and bottom nav pad themselves by the safe-area insets.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  // Android: the on-screen keyboard shrinks the layout instead of covering it (iOS ignores this;
  // dialogs follow the visual viewport there, see use-sheet-keyboard).
  interactiveWidget: 'resizes-content',
  // Browser and installed-app chrome: the design system's `bg` per colour scheme.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fdfbf9' },
    { media: '(prefers-color-scheme: dark)', color: '#1c1917' },
  ],
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  // The marketing copy belongs to the (marketing) pages only: keep it out of the app's client payload.
  const clientMessages = Object.fromEntries(
    Object.entries(await getMessages()).filter(([namespace]) => namespace !== 'landing'),
  );

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Hides the server-rendered consent banner (auth pages) for visitors who already chose. */}
        <script dangerouslySetInnerHTML={{ __html: CONSENT_SCRIPT }} />
      </head>
      <body>
        <NextIntlClientProvider messages={clientMessages}>
          <AppProviders>{children}</AppProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
