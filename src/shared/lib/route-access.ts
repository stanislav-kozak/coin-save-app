import { routing } from '@/shared/i18n/routing';

export const PUBLIC_PATHS = [
  '/login',
  '/signup',
  '/check-email',
  '/verify-email',
  '/forgot-password',
  '/reset-password',
  '/styleguide',
  // An email link: it must keep its token while signed out (the page sends to login itself).
  '/invitations/accept',
  // An app's connection request (OAuth): the page keeps it across login itself, like invitations.
  '/oauth/consent',
  // The public, search-indexed marketing pages (English only).
  '/welcome',
  '/features',
  '/privacy',
] as const;

/** The marketing site is English-only (the app itself also speaks Ukrainian). */
export const LANDING_LOCALE = 'en';

/** Pages that make no sense once signed in. Email-link pages (verify, reset) are deliberately absent. */
export const GUEST_ONLY_PATHS = ['/login', '/signup', '/forgot-password', '/check-email'] as const;

const locales: readonly string[] = routing.locales;

function splitLocale(pathname: string): { locale: string; path: string } {
  const segments = pathname.split('/').filter(Boolean);
  const hasLocale = segments.length > 0 && locales.includes(segments[0]);
  return {
    locale: hasLocale ? segments[0] : routing.defaultLocale,
    path: '/' + (hasLocale ? segments.slice(1) : segments).join('/'),
  };
}

function matches(path: string, list: readonly string[]): boolean {
  return list.some((p) => path === p || path.startsWith(`${p}/`));
}

/** Where to send a request that has no session, or null if it may proceed. */
export function getLoginRedirect(pathname: string, hasSession: boolean): string | null {
  if (hasSession) return null;
  if (isGuestHome(pathname)) return null;
  const { locale, path } = splitLocale(pathname);
  return matches(path, PUBLIC_PATHS) ? null : `/${locale}/login`;
}

/**
 * A guest on the English home (`/`, which next-intl sends to `/en`, or `/en` itself) sees the landing.
 * Signed in, the same address opens the app; any other locale's home still goes to its login.
 */
function isGuestHome(pathname: string): boolean {
  return pathname === '/' || pathname.replace(/\/$/, '') === `/${LANDING_LOCALE}`;
}

/**
 * The page to serve, unseen in the address bar, for a guest's `/en`: the static landing. Reading the
 * session cookie in the page itself would make it dynamic, so the proxy picks the page instead.
 */
export function getLandingRewrite(pathname: string, hasSession: boolean): string | null {
  if (hasSession) return null;
  return pathname.replace(/\/$/, '') === `/${LANDING_LOCALE}` ? `/${LANDING_LOCALE}/welcome` : null;
}

/** Where to send a signed-in user who opened a guest-only page, or null. */
export function getSignedInRedirect(pathname: string, hasSession: boolean): string | null {
  if (!hasSession) return null;
  const { locale, path } = splitLocale(pathname);
  return matches(path, GUEST_ONLY_PATHS) ? `/${locale}` : null;
}
