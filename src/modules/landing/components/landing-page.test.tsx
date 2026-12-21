import { render, screen, within } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import en from '@/shared/i18n/messages/en.json';
import { DragVideo } from './drag-video';
import { FeaturePage } from './feature-page';
import { LandingPage } from './landing-page';

vi.mock('next/image', () => ({
  default: ({ alt, priority }: { alt: string; priority?: boolean }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} data-priority={priority ? 'true' : undefined} />
  ),
}));

const wrap = (ui: ReactNode) => (
  <NextIntlClientProvider locale="en" messages={en}>
    {ui}
  </NextIntlClientProvider>
);

const jsonLd = (container: HTMLElement) =>
  [...container.querySelectorAll('script[type="application/ld+json"]')].map((s) =>
    JSON.parse(s.textContent ?? ''),
  );

let play: ReturnType<typeof vi.fn>;
beforeEach(() => {
  play = vi.fn(() => Promise.resolve());
  HTMLMediaElement.prototype.play = play as never;
  HTMLMediaElement.prototype.pause = vi.fn();
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(private cb: (e: { isIntersecting: boolean }[]) => void) {}
      observe() {
        this.cb([{ isIntersecting: true }]);
      }
      disconnect() {}
    },
  );
});
afterEach(() => vi.unstubAllGlobals());

describe('LandingPage', () => {
  it('has one H1, and every screenshot says what it shows', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    render(wrap(<LandingPage />));
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const images = screen.getAllByRole('img').filter((i) => i.tagName === 'IMG');
    expect(images.length).toBeGreaterThanOrEqual(6);
    for (const img of images) expect(img.getAttribute('alt')!.length).toBeGreaterThan(20);
  });

  it('sends visitors to sign up and links every feature page', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    render(wrap(<LandingPage />));
    const ctas = screen.getAllByRole('link', { name: 'Start your family budget' });
    expect(ctas.length).toBeGreaterThanOrEqual(2);
    for (const a of ctas) expect(a).toHaveAttribute('href', '/en/signup');
    const footer = screen.getByRole('navigation', { name: 'Features' });
    expect(
      within(footer)
        .getAllByRole('link')
        .map((a) => a.getAttribute('href')),
    ).toEqual([
      '/en/features/shared-family-budget',
      '/en/features/spending-analytics',
      '/en/features/budget-limits',
      '/en/features/multi-currency',
    ]);
  });

  it('marks up the same FAQ that is on the page', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    const { container } = render(wrap(<LandingPage />));
    const faq = jsonLd(container).find((d) => d['@type'] === 'FAQPage');
    expect(faq.mainEntity).toHaveLength(8);
    for (const q of faq.mainEntity) expect(screen.getByText(q.name)).toBeInTheDocument();
  });
});

describe('FeaturePage', () => {
  it('titles the page with the search phrase and adds breadcrumbs', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    const { container } = render(wrap(<FeaturePage slug="budget-limits" />));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Monthly budget limits by category',
    );
    const types = jsonLd(container).map((d) => d['@type']);
    expect(types).toEqual(['BreadcrumbList', 'FAQPage']);
  });

  it('marks its own link in the header page navigation', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    render(wrap(<FeaturePage slug="budget-limits" />));
    const header = screen.getByRole('navigation', { name: 'Main' });
    expect(within(header).getByRole('link', { name: 'Limits' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(header).getByRole('link', { name: 'Analytics' })).not.toHaveAttribute(
      'aria-current',
    );
  });
});

describe('DragVideo', () => {
  it('plays once it comes into view', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    render(<DragVideo label="Drag demo" />);
    expect(play).toHaveBeenCalled();
  });

  it('stays on its poster with reduced motion', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const { container } = render(<DragVideo label="Drag demo" />);
    expect(play).not.toHaveBeenCalled();
    expect(container.querySelector('video')).toHaveAttribute('poster', '/landing/drag-poster.webp');
  });
});
