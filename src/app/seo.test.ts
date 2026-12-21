import { describe, expect, it } from 'vitest';
import robots from './robots';
import sitemap from './sitemap';

describe('sitemap', () => {
  it('lists only the public English marketing pages', () => {
    expect(sitemap().map((e) => e.url)).toEqual([
      'https://app.coinsavekeeper.com/en',
      'https://app.coinsavekeeper.com/en/features/shared-family-budget',
      'https://app.coinsavekeeper.com/en/features/spending-analytics',
      'https://app.coinsavekeeper.com/en/features/budget-limits',
      'https://app.coinsavekeeper.com/en/features/multi-currency',
      'https://app.coinsavekeeper.com/en/privacy',
    ]);
  });
});

describe('robots', () => {
  it('keeps crawlers out of the API and the signed-in app, and points to the sitemap', () => {
    const r = robots();
    const rules = Array.isArray(r.rules) ? r.rules[0] : r.rules;
    expect(rules.disallow).toEqual(expect.arrayContaining(['/api/', '/en/s/', '/uk/']));
    expect(rules.disallow).not.toContain('/en/features/');
    expect(r.sitemap).toBe('https://app.coinsavekeeper.com/sitemap.xml');
  });
});
