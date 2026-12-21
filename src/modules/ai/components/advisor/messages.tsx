'use client';

import { Sparkles } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { BrandMark } from '@/shared/ui/brand-mark';
import { parseAdvisorText, type AiAction } from '../../lib/advisor';
import { formatDuration, formatUsd } from '../../lib/format';
import type { AiCompletion } from '../../lib/providers';
import { ActionCard } from './action-card';

/** After this long, say an answer can take a while (a slow model, a long period). */
const SLOW_AFTER_MS = 10_000;

export function UserMessage({ content }: { content: string }) {
  const t = useTranslations('ai.advisor');
  return (
    <li className="flex justify-end">
      <div className="max-w-4/5 rounded-card bg-primary/10 px-4 py-3">
        <span className="sr-only">{t('you')}: </span>
        <p className="text-body break-words whitespace-pre-wrap">{content}</p>
      </div>
    </li>
  );
}

type AssistantProps = {
  content: string;
  actions: AiAction[];
  spaceId: string;
  conversationId: string;
  /** Still arriving: a caret at the end, actions not applicable yet. */
  streaming?: boolean;
  /** Not saved yet (streaming or being saved): actions wait. */
  pending?: boolean;
  meta?: AiCompletion | null;
};

export function AssistantMessage({
  content,
  actions,
  spaceId,
  conversationId,
  streaming = false,
  pending = false,
  meta,
}: AssistantProps) {
  const t = useTranslations('ai.advisor');
  return (
    <li className="flex gap-3">
      <span
        aria-hidden
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
      >
        <Sparkles className="size-4" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <span className="sr-only">{t('advisor')}:</span>
        <AdvisorText text={content} caret={streaming} />
        {actions.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {actions.map((action) => (
              <ActionCard
                key={action.id}
                action={action}
                spaceId={spaceId}
                conversationId={conversationId}
                pending={pending}
              />
            ))}
          </ul>
        ) : null}
        {meta ? <AnswerMeta meta={meta} /> : null}
      </div>
    </li>
  );
}

function AdvisorText({ text, caret }: { text: string; caret: boolean }) {
  const blocks = parseAdvisorText(text);
  const caretEl = caret ? (
    <span
      aria-hidden
      className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-primary align-middle"
    />
  ) : null;
  return (
    <div className="flex flex-col gap-2 text-body">
      {blocks.map((block, i) => {
        const last = i === blocks.length - 1;
        return block.kind === 'list' ? (
          <ul key={i} className="flex list-disc flex-col gap-2 pl-5 marker:text-primary">
            {block.items.map((item, j) => (
              <li key={j}>
                {item}
                {last && j === block.items.length - 1 ? caretEl : null}
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>
            {block.text}
            {last ? caretEl : null}
          </p>
        );
      })}
      {blocks.length === 0 ? caretEl : null}
    </div>
  );
}

function AnswerMeta({ meta }: { meta: AiCompletion }) {
  const t = useTranslations('ai.advisor');
  const locale = useLocale();
  const parts = [
    meta.model,
    meta.costUsd === null
      ? null
      : Number(meta.costUsd) === 0
        ? t('free')
        : formatUsd(meta.costUsd, locale),
    formatDuration(meta.durationMs, locale),
  ].filter(Boolean);
  return <span className="text-caption text-muted-foreground">{parts.join(' · ')}</span>;
}

/** Before the first words arrive. */
export function Thinking() {
  const t = useTranslations('ai.advisor');
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), SLOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);
  return (
    <li role="status" aria-busy="true" className="flex items-center gap-3">
      <BrandMark size={32} motion="loop" />
      <div className="flex flex-col">
        <span className="text-body">{t('thinking')}</span>
        {slow ? <span className="text-caption text-muted-foreground">{t('slow')}</span> : null}
      </div>
    </li>
  );
}
