'use client';

import { ArrowUp, Square } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRef, type FormEvent, type KeyboardEvent } from 'react';
import { cn } from '@/shared/lib/utils';
import { QUESTION_MAX } from '../../lib/advisor';

/** Show the counter only when the limit gets close. */
const COUNTER_FROM = 900;

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSend: (question: string) => void;
  onStop: () => void;
  /** An answer is on its way: sending waits, the button stops it instead. */
  busy: boolean;
  /** Default: the advisor's «Запитайте про свої витрати…». */
  placeholder?: string;
  /** The longest message the server accepts (default: the advisor's). */
  max?: number;
};

export function Composer({
  value,
  onChange,
  onSend,
  onStop,
  busy,
  placeholder,
  max = QUESTION_MAX,
}: Props) {
  const t = useTranslations('ai.advisor');
  const ref = useRef<HTMLTextAreaElement>(null);
  const question = value.trim();
  const tooLong = value.length > max;
  const hint = placeholder ?? t('placeholder');
  const canSend = !busy && question.length > 0 && !tooLong;

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (canSend) onSend(question);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-1">
      <div className="flex items-end gap-2 rounded-control border border-input bg-card p-2 focus-within:border-primary">
        <textarea
          ref={ref}
          rows={1}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={hint}
          aria-label={hint}
          aria-invalid={tooLong || undefined}
          className="field-sizing-content max-h-32 min-h-8 flex-1 resize-none bg-transparent px-2 py-1 text-field text-foreground outline-none placeholder:text-muted-foreground md:text-body"
        />
        {busy ? (
          <button
            type="button"
            onClick={onStop}
            aria-label={t('stop')}
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <Square aria-hidden className="size-3 fill-current" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!canSend}
            aria-label={t('send')}
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring/50 disabled:opacity-50"
          >
            <ArrowUp aria-hidden className="size-4" />
          </button>
        )}
      </div>
      {value.length >= max - (QUESTION_MAX - COUNTER_FROM) ? (
        <span
          className={cn(
            'self-end text-caption',
            tooLong ? 'text-destructive' : 'text-muted-foreground',
          )}
        >
          {t('counter', { count: value.length, max })}
        </span>
      ) : null}
    </form>
  );
}
