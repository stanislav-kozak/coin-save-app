import { describe, expect, it } from 'vitest';
import { monthPeriod, parseAdvisorText, periodTitle, previewText } from './advisor';

describe('parseAdvisorText', () => {
  it('groups bullet lines into lists and keeps other lines as paragraphs', () => {
    expect(parseAdvisorText('Огляд місяця:\n- Їжа — 40%\n• Кафе +15%\n\nПорада наостанок')).toEqual(
      [
        { kind: 'paragraph', text: 'Огляд місяця:' },
        { kind: 'list', items: ['Їжа — 40%', 'Кафе +15%'] },
        { kind: 'paragraph', text: 'Порада наостанок' },
      ],
    );
  });

  it('reads a partial answer: a bare marker is not an item yet', () => {
    expect(parseAdvisorText('- Їжа — 40%\n- ')).toEqual([{ kind: 'list', items: ['Їжа — 40%'] }]);
    expect(parseAdvisorText('- Їжа — 4')).toEqual([{ kind: 'list', items: ['Їжа — 4'] }]);
  });
});

describe('previewText', () => {
  it('drops the list markers of a cut-off preview', () => {
    expect(previewText('- Їжа — 40%\n- Кафе зро')).toBe('Їжа — 40% Кафе зро');
  });
});

describe('periods', () => {
  it('gives this and last whole month', () => {
    const now = new Date(2026, 0, 21);
    expect(monthPeriod(now, 0)).toEqual({ from: '2026-01-01', to: '2026-01-31' });
    expect(monthPeriod(now, -1)).toEqual({ from: '2025-12-01', to: '2025-12-31' });
  });

  it('names a whole month by its name and anything else as a range', () => {
    expect(periodTitle({ from: '2026-12-01', to: '2026-12-31' }, 'uk')).toBe('Грудень 2026');
    expect(periodTitle({ from: '2026-12-01T00:00:00.000Z', to: '2026-12-31' }, 'en')).toBe(
      'December 2026',
    );
    expect(periodTitle({ from: '2026-12-01', to: '2026-12-15' }, 'en')).toMatch(/Dec 1\s*–\s*15/);
  });
});
