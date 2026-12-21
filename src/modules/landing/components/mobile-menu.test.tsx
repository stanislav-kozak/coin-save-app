import { fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { expect, it } from 'vitest';
import en from '@/shared/i18n/messages/en.json';
import { MobileMenu } from './mobile-menu';

const labels = { open: 'Open menu', close: 'Close menu', login: 'Log in', theme: 'Theme' };
const pages = [
  { href: '/features/budget-limits', label: 'Limits' },
  { href: '/features/spending-analytics', label: 'Analytics' },
];

function renderMenu() {
  render(
    <NextIntlClientProvider locale="en" messages={en}>
      <MobileMenu pages={pages} current="/features/budget-limits" labels={labels} />
    </NextIntlClientProvider>,
  );
}

it('opens the page links and closes with Escape or a chosen link', () => {
  renderMenu();
  expect(screen.queryByRole('link', { name: 'Limits' })).toBeNull(); // hidden while closed
  fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
  expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
    'aria-expanded',
    'true',
  );
  expect(screen.getByRole('link', { name: 'Limits' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Log in' })).toHaveAttribute('href', '/en/login');

  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );

  fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
  fireEvent.click(screen.getByRole('link', { name: 'Analytics' }));
  expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
});
