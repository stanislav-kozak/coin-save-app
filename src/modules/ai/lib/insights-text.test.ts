import { describe, expect, it } from 'vitest';
import { parseInsightsText } from './insights-text';

describe('parseInsightsText', () => {
  it('turns «- …» lines into list items without the markers', () => {
    expect(parseInsightsText('- Продукти — 40% витрат\n- Кафе зросло на 15%\n')).toEqual({
      kind: 'list',
      items: ['Продукти — 40% витрат', 'Кафе зросло на 15%'],
    });
  });

  it('accepts other bullet styles, numbers and blank lines between items', () => {
    expect(parseInsightsText('• one\r\n\r\n* two\n1. three\n2) four')).toEqual({
      kind: 'list',
      items: ['one', 'two', 'three', 'four'],
    });
  });

  it('keeps unmarked lines of a bulleted answer as items', () => {
    expect(parseInsightsText('Ось що видно:\n- one').items).toEqual(['Ось що видно:', 'one']);
  });

  it('keeps plain text as paragraphs', () => {
    expect(parseInsightsText('  Витрати стабільні.  \n\nЛіміти не перевищено.')).toEqual({
      kind: 'paragraphs',
      items: ['Витрати стабільні.', 'Ліміти не перевищено.'],
    });
  });

  it('does not take a minus inside a line for a bullet', () => {
    expect(parseInsightsText('Баланс -200 ₴').kind).toBe('paragraphs');
  });
});
