import { describe, expect, it } from 'vitest';
import { formatDuration, formatUsd } from './format';

describe('formatUsd', () => {
  it('keeps fractions of a cent instead of rounding them away', () => {
    expect(formatUsd('0.0002', 'en')).toBe('$0.0002');
    expect(formatUsd('0.000015', 'en')).toBe('$0.000015');
  });

  it('shows whole cents as usual', () => {
    expect(formatUsd('1.5', 'en')).toBe('$1.50');
  });
});

describe('formatDuration', () => {
  it('shows seconds with one decimal', () => {
    expect(formatDuration(3420, 'en')).toBe('3.4 sec');
  });
});
