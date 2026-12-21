import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CONSENT_KEY,
  CONSENT_MAX_AGE_MS,
  CONSENT_SCRIPT,
  cleanLocation,
  consentStore,
  isAnalyticsHost,
  isTrackedPath,
  readConsent,
  track,
} from './analytics';

beforeEach(() => {
  localStorage.clear();
  consentStore.reset();
});
afterEach(() => {
  delete window.gtag;
});

describe('isTrackedPath', () => {
  it.each([
    '/en',
    '/en/',
    '/en/welcome',
    '/en/features/budget-limits',
    '/en/privacy',
    '/en/login',
    '/uk/signup',
    '/en/forgot-password',
    '/en/check-email',
  ])('tracks the public page %s', (path) => expect(isTrackedPath(path)).toBe(true));
  it.each([
    '/en/s/abc',
    '/en/onboarding',
    '/en/invitations/accept',
    '/en/verify-email',
    '/en/reset-password',
    '/en/styleguide',
    '/en/features',
  ])('never tracks %s', (path) => expect(isTrackedPath(path)).toBe(false));
});

it('reports only from the production host', () => {
  expect(isAnalyticsHost('app.coinsavekeeper.com')).toBe(true);
  expect(isAnalyticsHost('localhost')).toBe(false);
});

it('keeps campaign tags and drops every other parameter and the hash', () => {
  expect(
    cleanLocation(
      'https://app.coinsavekeeper.com/en/login?next=%2Fen%2Fs%2Fspace1&utm_source=reddit&utm_campaign=x#how',
    ),
  ).toBe('https://app.coinsavekeeper.com/en/login?utm_source=reddit&utm_campaign=x');
  expect(cleanLocation('https://app.coinsavekeeper.com/en?email=a%40b.co')).toBe(
    'https://app.coinsavekeeper.com/en',
  );
});

describe('consent', () => {
  it('remembers the choice for a year, then asks again', () => {
    expect(consentStore.getSnapshot().consent).toBeNull();
    consentStore.choose('granted');
    expect(consentStore.getSnapshot()).toEqual({ consent: 'granted', settingsOpen: false });
    const { at } = JSON.parse(localStorage.getItem(CONSENT_KEY)!);
    expect(readConsent(at + CONSENT_MAX_AGE_MS - 1)).toBe('granted');
    expect(readConsent(at + CONSENT_MAX_AGE_MS + 1)).toBeNull();
  });

  it('ignores a malformed saved value', () => {
    localStorage.setItem(CONSENT_KEY, '{"value":"yes","at":1}');
    expect(readConsent()).toBeNull();
    localStorage.setItem(CONSENT_KEY, 'not json');
    expect(readConsent()).toBeNull();
  });

  it('reopens from the settings and closes on a choice', () => {
    consentStore.choose('denied');
    consentStore.openSettings();
    expect(consentStore.getSnapshot()).toEqual({ consent: 'denied', settingsOpen: true });
    consentStore.choose('granted');
    expect(consentStore.getSnapshot().settingsOpen).toBe(false);
  });
});

describe('track', () => {
  it('sends nothing without consent or without GA', () => {
    const gtag = vi.fn();
    track('cta_click', { location: 'hero' }); // no GA
    window.gtag = gtag;
    track('cta_click', { location: 'hero' }); // no consent
    consentStore.choose('denied');
    track('cta_click', { location: 'hero' });
    expect(gtag).not.toHaveBeenCalled();
    consentStore.choose('granted');
    track('cta_click', { location: 'hero' });
    expect(gtag).toHaveBeenCalledWith('event', 'cta_click', { location: 'hero' });
  });
});

describe('CONSENT_SCRIPT', () => {
  const run = () => {
    document.documentElement.removeAttribute('data-consent-chosen');
    new Function(CONSENT_SCRIPT)();
    return document.documentElement.hasAttribute('data-consent-chosen');
  };
  it('marks the page only for a valid, recent choice', () => {
    expect(run()).toBe(false);
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ value: 'denied', at: Date.now() }));
    expect(run()).toBe(true);
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ value: 'granted', at: Date.now() - CONSENT_MAX_AGE_MS - 1 }),
    );
    expect(run()).toBe(false);
    localStorage.setItem(CONSENT_KEY, 'oops');
    expect(run()).toBe(false);
  });
});
