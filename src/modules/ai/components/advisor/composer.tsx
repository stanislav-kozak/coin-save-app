'use client';

import { ArrowUp, Square } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  useRef,
  type ClipboardEvent,
  type DragEvent,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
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
  /** Left of the field, inside its box (the assistant's paperclip). */
  leading?: ReactNode;
  /** Above the field, inside its box (the assistant's photos). */
  above?: ReactNode;
  /** There is something to send besides the text (photos): an empty text is fine then. */
  hasAttachments?: boolean;
  /** Not ready to send yet (a photo is still being prepared). */
  sendBlocked?: boolean;
  /** Files pasted into the field or dropped on it. Without it, both are left to the browser. */
  onFiles?: (files: File[]) => void;
};

export function Composer({
  value,
  onChange,
  onSend,
  onStop,
  busy,
  placeholder,
  max = QUESTION_MAX,
  leading,
  above,
  hasAttachments = false,
  sendBlocked = false,
  onFiles,
}: Props) {
  const t = useTranslations('ai.advisor');
  const ref = useRef<HTMLTextAreaElement>(null);
  const question = value.trim();
  const tooLong = value.length > max;
  const hint = placeholder ?? t('placeholder');
  const canSend = !busy && !sendBlocked && (question.length > 0 || hasAttachments) && !tooLong;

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

  const files = (list: FileList | null) =>
    Array.from(list ?? []).filter((f) => f.type.startsWith('image/') || /\.hei[cf]$/i.test(f.name));
  const onPaste = (e: ClipboardEvent<HTMLTextAreaElement>) => {
    const pasted = files(e.clipboardData.files);
    if (!onFiles || pasted.length === 0) return;
    e.preventDefault();
    onFiles(pasted);
  };
  const onDrop = (e: DragEvent<HTMLFormElement>) => {
    if (!onFiles) return;
    e.preventDefault();
    onFiles(files(e.dataTransfer.files));
  };

  return (
    <form
      onSubmit={submit}
      onDragOver={onFiles ? (e) => e.preventDefault() : undefined}
      onDrop={onFiles ? onDrop : undefined}
      className="flex flex-col gap-1"
    >
      <div className="flex flex-col gap-2 rounded-control border border-input bg-card p-2 focus-within:border-primary">
        {above}
        <div className="flex items-end gap-2">
          {leading}
          <textarea
            ref={ref}
            rows={1}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={onKeyDown}
            onPaste={onPaste}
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
