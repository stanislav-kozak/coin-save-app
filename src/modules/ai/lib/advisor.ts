import type { components } from '@/generated/api';
import { dayKey } from '@/shared/lib/periods';

export type AiConversation = components['schemas']['AiConversationDto'];
export type AiConversationDetail = components['schemas']['AiConversationDetailDto'];
export type AiMessage = components['schemas']['AiMessageDto'];
export type AiAction = components['schemas']['AiActionDto'];

/** The longest follow-up question the server accepts. */
export const QUESTION_MAX = 1000;

export type AdvisorPeriod = { from: string; to: string };
export type PeriodChoice = 'thisMonth' | 'lastMonth';

/** A whole calendar month as inclusive local dates, `offset` months from now. */
export function monthPeriod(now: Date, offset: 0 | -1): AdvisorPeriod {
  const y = now.getFullYear();
  const m = now.getMonth() + offset;
  return { from: dayKey(new Date(y, m, 1)), to: dayKey(new Date(y, m + 1, 0)) };
}

const fromKey = (key: string) => {
  const [y, m, d] = key.slice(0, 10).split('-').map(Number);
  return new Date(y!, m! - 1, d!);
};

/** «Грудень 2026» for a whole month, else «1–15 груд. 2026». */
export function periodTitle({ from, to }: AdvisorPeriod, locale: string): string {
  const start = fromKey(from);
  const end = fromKey(to);
  const wholeMonth =
    start.getDate() === 1 &&
    start.getMonth() === end.getMonth() &&
    start.getFullYear() === end.getFullYear() &&
    new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1).getDate() === 1;
  if (wholeMonth) {
    const month = new Intl.DateTimeFormat(locale, { month: 'long' }).format(start);
    return `${month.charAt(0).toLocaleUpperCase(locale)}${month.slice(1)} ${start.getFullYear()}`;
  }
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).formatRange(start, end);
}

const BULLET = /^(?:[-•*–]|\d+[.)])\s+/;
/** A marker still waiting for its text (the stream stopped right after «- »). */
const BARE_MARKER = /^(?:[-•*–]|\d+[.)])$/;

export type TextBlock = { kind: 'list'; items: string[] } | { kind: 'paragraph'; text: string };

/**
 * The answer is plain text, asked for «- …» lines. Consecutive bullet lines become one list (markers
 * dropped); other lines are paragraphs. Works on a partial answer while it streams in.
 */
export function parseAdvisorText(text: string): TextBlock[] {
  const blocks: TextBlock[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || BARE_MARKER.test(line)) continue;
    if (BULLET.test(line)) {
      const item = line.replace(BULLET, '').trim();
      if (!item) continue;
      const last = blocks.at(-1);
      if (last?.kind === 'list') last.items.push(item);
      else blocks.push({ kind: 'list', items: [item] });
    } else {
      blocks.push({ kind: 'paragraph', text: line });
    }
  }
  return blocks;
}

/** The chat list's preview without list markers: the first point, as plain text. */
export function previewText(preview: string): string {
  return parseAdvisorText(preview)
    .flatMap((b) => (b.kind === 'list' ? b.items : [b.text]))
    .join(' ');
}
