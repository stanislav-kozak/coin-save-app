import { describe, expect, it } from 'vitest';
import { breadcrumbs, faqPage, serializeJsonLd, softwareApplication, webSite } from './json-ld';

describe('json-ld', () => {
  it('describes the app as a free finance application', () => {
    const app = softwareApplication('Shared budget');
    expect(app).toMatchObject({
      '@type': 'SoftwareApplication',
      applicationCategory: 'FinanceApplication',
      offers: { price: '0' },
      url: 'https://app.coinsavekeeper.com/en',
    });
  });

  it('names the site CoinSaveKeeper, with the spellings people search for', () => {
    const site = webSite();
    expect(site).toMatchObject({
      '@type': 'WebSite',
      name: 'CoinSaveKeeper',
      url: 'https://app.coinsavekeeper.com/en',
    });
    expect(site.alternateName).toEqual(
      expect.arrayContaining(['CoinSave Keeper', 'Coin Save Keeper']),
    );
    expect(softwareApplication('x')).toMatchObject({ name: 'CoinSaveKeeper' });
  });

  it('turns questions into a FAQPage', () => {
    expect(faqPage([{ q: 'Free?', a: 'Yes.' }]).mainEntity).toEqual([
      { '@type': 'Question', name: 'Free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes.' } },
    ]);
  });

  it('numbers breadcrumbs from 1 with absolute URLs', () => {
    const list = breadcrumbs([
      { name: 'Home', path: '/en' },
      { name: 'Limits', path: '/en/features/budget-limits' },
    ]).itemListElement;
    expect(list.map((i) => [i.position, i.item])).toEqual([
      [1, 'https://app.coinsavekeeper.com/en'],
      [2, 'https://app.coinsavekeeper.com/en/features/budget-limits'],
    ]);
  });

  it('never lets text close the script tag', () => {
    const json = serializeJsonLd({ text: '</script><script>alert(1)</script>' });
    expect(json).not.toContain('</script>');
    expect(JSON.parse(json)).toEqual({ text: '</script><script>alert(1)</script>' });
  });
});
