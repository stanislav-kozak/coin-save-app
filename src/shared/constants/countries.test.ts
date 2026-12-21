import { describe, expect, it } from 'vitest';
import { COUNTRY_CODES, countryName, countryOptions } from './countries';

describe('countries', () => {
  it('holds every ISO 3166-1 alpha-2 code the backend accepts, once', () => {
    expect(COUNTRY_CODES).toHaveLength(249);
    expect(new Set(COUNTRY_CODES).size).toBe(249);
    expect(COUNTRY_CODES).toContain('UA');
  });

  it('names a country in the UI language', () => {
    expect(countryName('UA', 'uk')).toBe('Україна');
    expect(countryName('UA', 'en')).toBe('Ukraine');
  });

  it('sorts the options by the localized name', () => {
    const names = countryOptions('uk').map((o) => o.name);
    expect(names).toEqual([...names].sort(new Intl.Collator('uk').compare));
    expect(countryOptions('uk')).toHaveLength(249);
  });
});
