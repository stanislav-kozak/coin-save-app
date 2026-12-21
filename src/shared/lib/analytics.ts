import { SITE_URL } from '@/shared/constants/site';

/**
 * Visitor analytics (GA4) for the public pages, behind consent. Nothing is loaded or sent until
 * the visitor accepts; nothing personal (email, name, ids, amounts) is ever sent.
 */

export type Consent = 'granted' | 'denied';

export const CONSENT_KEY = 'cs-consent';
/** Ask again after a year. */
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

const LOCALE_PREFIX = /^\/(en|uk)(?=\/|$)/;
const TRACKED =
  /^(\/|\/welcome|\/privacy|\/features\/[^/]+|\/login|\/signup|\/forgot-password|\/check-email)$/;

/**
 * The public pages only. Not the app (families' money lives there) and not the pages opened from
 * emails: `verify-email` and `reset-password` carry one-time tokens.
 */
export function isTrackedPath(pathname: string): boolean {
  const path = pathname.replace(LOCALE_PREFIX, '').replace(/\/$/, '') || '/';
  return TRACKED.test(path);
}

/** Only the production site reports: local dev and local Docker runs send nothing. */
export function isAnalyticsHost(hostname: string): boolean {
  return hostname === new URL(SITE_URL).hostname;
}

/** The address as GA sees it: campaign tags kept, every other parameter and the hash dropped. */
export function cleanLocation(href: string): string {
  const url = new URL(href);
  const kept = new URLSearchParams();
  url.searchParams.forEach((value, key) => {
    if (key.startsWith('utm_')) kept.append(key, value);
  });
  const query = kept.toString();
  return `${url.origin}${url.pathname}${query ? `?${query}` : ''}`;
}

export function readConsent(now = Date.now()): Consent | null {
  try {
    const saved = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? 'null') as {
      value?: unknown;
      at?: unknown;
    } | null;
    if (!saved || (saved.value !== 'granted' && saved.value !== 'denied')) return null;
    if (typeof saved.at !== 'number' || now - saved.at > CONSENT_MAX_AGE_MS) return null;
    return saved.value;
  } catch {
    return null;
  }
}

/**
 * For <head>: marks `html[data-consent-chosen]` when a valid choice is stored, so the
 * server-rendered banner is hidden (globals.css) before the first paint. Mirrors readConsent.
 */
export const CONSENT_SCRIPT = `try{var c=JSON.parse(localStorage.getItem('${CONSENT_KEY}'));if(c&&(c.value==='granted'||c.value==='denied')&&typeof c.at==='number'&&Date.now()-c.at<=${CONSENT_MAX_AGE_MS})document.documentElement.setAttribute('data-consent-chosen','')}catch(e){}`;

// ── A tiny store shared by the banner, the settings button and the loader ──────────────────

export type ConsentState = { consent: Consent | null; settingsOpen: boolean };

const SERVER_STATE: ConsentState = { consent: null, settingsOpen: false };
let state: ConsentState | null = null;
const listeners = new Set<() => void>();

function set(next: ConsentState) {
  state = next;
  listeners.forEach((l) => l());
}

export const consentStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot(): ConsentState {
    state ??= { consent: readConsent(), settingsOpen: false };
    return state;
  },
  getServerSnapshot: (): ConsentState => SERVER_STATE,
  choose(value: Consent) {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ value, at: Date.now() }));
    } catch {
      // private mode: the choice lasts for this page only
    }
    set({ consent: value, settingsOpen: false });
  },
  openSettings() {
    set({ ...consentStore.getSnapshot(), settingsOpen: true });
  },
  /** Tests only. */
  reset() {
    state = null;
  },
};

// ── Sending ─────────────────────────────────────────────────────────────────────────────────

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/** Sends an event; does nothing before GA is loaded or once consent is withdrawn. */
export function track(event: string, params: Record<string, string> = {}) {
  if (typeof window === 'undefined' || !window.gtag) return;
  if (consentStore.getSnapshot().consent !== 'granted') return;
  window.gtag('event', event, params);
}

/** GA's own cookies, removed when the visitor declines after accepting. */
export function deleteGaCookies() {
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((n) => n.startsWith('_ga'));
  const parts = location.hostname.split('.');
  const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)];
  for (const name of names) {
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
  }
}
