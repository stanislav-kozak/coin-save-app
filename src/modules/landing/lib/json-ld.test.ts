import { describe, expect, it } from 'vitest';
import { breadcrumbs, faqPage, serializeJsonLd, softwareApplication } from './json-ld';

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
