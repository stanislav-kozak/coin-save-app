'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import { Link } from '@/shared/i18n/navigation';
import { consentStore, isTrackedPath } from '@/shared/lib/analytics';
import { LANDING_LOCALE } from '@/shared/lib/route-access';
import { Button } from '@/shared/ui/button';

/**
 * Asks once (and again after a year, or from «Cookie settings») whether GA may count the visit.
 * Accept and Decline weigh the same. Fixed to the bottom centre (a bar from `md`, text and buttons in a row), so it never shifts
 * the page. It paints
 * with the page, without a fade (a fade would make it a late LCP); reopened, it slides in.
 */
export function ConsentBanner() {
  const t = useTranslations('consent');
  const pathname = usePathname();
  const { consent, settingsOpen } = useSyncExternalStore(
    consentStore.subscribe,
    consentStore.getSnapshot,
    // In the HTML for everyone, so it paints with the page (not late, as the page's LCP);
    // CONSENT_SCRIPT hides it before the first paint for visitors who have already chosen.
    consentStore.getServerSnapshot,
  );
  if (!isTrackedPath(pathname) || (consent !== null && !settingsOpen)) return null;

  return (
    <section
      data-consent-banner
      data-open={settingsOpen ? '' : undefined}
      aria-labelledby="consent-title"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-3xl flex-col gap-4 rounded-card border border-border bg-card p-5 shadow-modal motion-safe:data-open:animate-in motion-safe:data-open:fade-in motion-safe:data-open:slide-in-from-bottom-4 motion-safe:data-open:duration-300 sm:bottom-6 md:flex-row md:items-center md:gap-6"
    >
      <h2 id="consent-title" className="sr-only">
        {t('title')}
      </h2>
      <p className="text-body text-foreground md:flex-1">
        {t('text')} {/* The privacy page exists in English only. */}
        <Link
          href="/privacy"
          locale={LANDING_LOCALE}
          className="font-medium text-primary-text hover:underline"
        >
          {t('privacy')}
        </Link>
      </p>
      <div className="grid shrink-0 grid-cols-2 gap-3 md:w-64">
        <Button variant="secondary" onClick={() => consentStore.choose('denied')}>
          {t('decline')}
        </Button>
        <Button variant="secondary" onClick={() => consentStore.choose('granted')}>
          {t('accept')}
        </Button>
      </div>
    </section>
  );
}

/** Reopens the banner: the visitor can change their mind at any time. */
export function CookieSettingsButton({ className }: { className?: string }) {
  const t = useTranslations('consent');
  return (
    <button type="button" onClick={() => consentStore.openSettings()} className={className}>
      {t('settings')}
    </button>
  );
}
