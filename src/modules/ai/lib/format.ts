/** «3,4 с» / «3.4 sec»: how long the model took. */
export function formatDuration(ms: number, locale: string): string {
  return new Intl.NumberFormat(locale, {
    style: 'unit',
    unit: 'second',
    unitDisplay: 'short',
    maximumFractionDigits: 1,
  }).format(ms / 1000);
}

/**
 * The request's cost in USD, from the decimal string. AI calls cost fractions of a cent, so it keeps
 * up to 6 decimals instead of rounding to «$0.00».
 */
export function formatUsd(amount: string, locale: string): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'USD',
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  }).format(amount as Intl.StringNumericLiteral);
}
