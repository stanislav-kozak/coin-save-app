import { BRAND_ALIASES, BRAND_NAME, SITE_URL } from '@/shared/constants/site';

type Faq = { q: string; a: string }[];

/** Structured data for search engines (schema.org), as the object a `<script type="application/ld+json">` holds. */
export function softwareApplication(description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: BRAND_NAME,
    alternateName: BRAND_ALIASES,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web, iOS, Android',
    url: `${SITE_URL}/en`,
    description,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: organization(),
  };
}

/** The site's name in search results (Google «site names»): only on the home page. */
export function webSite() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BRAND_NAME,
    alternateName: BRAND_ALIASES,
    url: `${SITE_URL}/en`,
  };
}

export function organization() {
  return {
    '@type': 'Organization',
    name: BRAND_NAME,
    alternateName: BRAND_ALIASES,
    url: `${SITE_URL}/en`,
    logo: `${SITE_URL}/apple-icon`,
  };
}

export function faqPage(items: Faq) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

/** JSON for an inline script: `<` escaped so text can never close the tag. */
export const serializeJsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');
