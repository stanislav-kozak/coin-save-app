'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { useEffect, useSyncExternalStore } from 'react';
import { GA_MEASUREMENT_ID } from '@/shared/constants/site';
import {
  cleanLocation,
  consentStore,
  deleteGaCookies,
  isAnalyticsHost,
  isTrackedPath,
  track,
} from '@/shared/lib/analytics';

/**
 * Loads GA4 once the visitor accepts — on the production host and a public page only — then
 * sends a page view per route (with a cleaned address) and the `[data-cta]` /
 * `[data-signup-method]` clicks. Before consent nothing is downloaded and no cookie is set.
 */
export function Analytics() {
  const { consent } = useSyncExternalStore(
    consentStore.subscribe,
    consentStore.getSnapshot,
    consentStore.getServerSnapshot,
  );
  const pathname = usePathname();
  const tracked = isTrackedPath(pathname);
  const allowed =
    consent === 'granted' &&
    tracked &&
    typeof window !== 'undefined' &&
    isAnalyticsHost(location.hostname);

  // A page view per route, with the address cleaned; gtag is set up on the first one. Leaving
  // the public pages (e.g. signing in moves into the app without a reload) switches GA off
  // entirely, so nothing from inside the app ever reaches it.
  useEffect(() => {
    if (!allowed) return;
    setUpGtag();
    setGaDisabled(false);
    track('page_view', { page_location: cleanLocation(location.href), page_title: document.title });
    return () => setGaDisabled(true);
  }, [allowed, pathname]);

  // Withdrawn after accepting: stop and forget.
  useEffect(() => {
    if (consent !== 'denied' || !window.gtag) return;
    window.gtag('consent', 'update', { analytics_storage: 'denied' });
    deleteGaCookies();
  }, [consent]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const cta = target?.closest<HTMLElement>('[data-cta]');
      // Both clicks lead to a full page load (another root layout, or the backend's Google
      // redirect): a beacon still goes out as the page unloads.
      if (cta) track('cta_click', { location: cta.dataset.cta!, transport_type: 'beacon' });
      const signup = target?.closest<HTMLElement>('[data-signup-method]');
      if (signup) {
        track('sign_up_start', { method: signup.dataset.signupMethod!, transport_type: 'beacon' });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Once loaded, gtag.js stays loaded even when this stops rendering it.
  if (!allowed) return null;
  return (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      strategy="lazyOnload"
    />
  );
}

/** Consent Mode v2 with advertising always denied; page views are sent by hand, cleaned. */
function setUpGtag() {
  if (window.gtag) {
    // Accepted again after declining.
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // gtag.js reads the `arguments` object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
}

/** GA's own off switch: while set, gtag.js sends nothing for this stream. */
function setGaDisabled(disabled: boolean) {
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_MEASUREMENT_ID}`] = disabled;
}
