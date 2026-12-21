/** The public origin: canonical URLs, the sitemap and social previews are absolute. */
export const SITE_URL = 'https://app.coinsavekeeper.com';

/**
 * Google Analytics 4 web stream (public, not a secret). Sent only from SITE_URL's host, only on
 * the public pages, and only after the visitor accepts (see shared/lib/analytics.ts).
 */
export const GA_MEASUREMENT_ID = 'G-EXJD9D80PZ';

/** The brand, as one word, everywhere search engines and people read it. */
export const BRAND_NAME = 'CoinSaveKeeper';
/** How people may type it: search engines learn these as the same site (schema.org alternateName). */
export const BRAND_ALIASES = ['CoinSave Keeper', 'Coin Save Keeper', 'CoinSave'];
