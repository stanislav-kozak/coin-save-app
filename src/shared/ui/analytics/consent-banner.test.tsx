import { act, fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactNode } from 'react';
import { beforeEach, expect, it, vi } from 'vitest';
import en from '@/shared/i18n/messages/en.json';
import { CONSENT_KEY, consentStore } from '@/shared/lib/analytics';
import { ConsentBanner, CookieSettingsButton } from './consent-banner';

let pathname = '/en';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));
vi.mock('@/shared/i18n/navigation', () => ({
  Link: ({ href, locale, children }: { href: string; locale?: string; children: ReactNode }) => (
    <a href={locale ? `/${locale}${href}` : href}>{children}</a>
  ),
}));

beforeEach(() => {
  localStorage.clear();
  consentStore.reset();
  pathname = '/en';
});

const renderBanner = () =>
  render(
    <NextIntlClientProvider locale="en" messages={en}>
      <ConsentBanner />
      <CookieSettingsButton />
    </NextIntlClientProvider>,
  );

it('asks a new visitor, with Accept and Decline side by side', () => {
  renderBanner();
  expect(screen.getByRole('region', { name: 'Cookie consent' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/en/privacy'); // English only;
  fireEvent.click(screen.getByRole('button', { name: 'Decline' }));
  expect(screen.queryByRole('region', { name: 'Cookie consent' })).toBeNull();
  expect(JSON.parse(localStorage.getItem(CONSENT_KEY)!).value).toBe('denied');
});

it('stays hidden after a choice until Cookie settings reopens it', () => {
  localStorage.setItem(CONSENT_KEY, JSON.stringify({ value: 'granted', at: Date.now() }));
  renderBanner();
  expect(screen.queryByRole('region', { name: 'Cookie consent' })).toBeNull();
  act(() => fireEvent.click(screen.getByRole('button', { name: 'Cookie settings' })));
  fireEvent.click(screen.getByRole('button', { name: 'Decline' }));
  expect(consentStore.getSnapshot().consent).toBe('denied');
});

it('never shows on pages that are not tracked', () => {
  pathname = '/en/reset-password';
  renderBanner();
  expect(screen.queryByRole('region', { name: 'Cookie consent' })).toBeNull();
});
