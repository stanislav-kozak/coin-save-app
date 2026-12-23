'use client';

import { ArrowLeft } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { SectionError } from '@/shared/ui/section-error';
import { LoadingRegion, Skeleton } from '@/shared/ui/skeleton';
import { useConversation } from '../../api/advisor-queries';
import type { useAdvisorStream } from '../../api/advisor-stream';
import { periodTitle, type AdvisorPeriod, type AiAction } from '../../lib/advisor';
import { Composer } from './composer';
import { ActionCard } from './action-card';
import { AssistantMessage, Thinking, UserMessage } from './messages';
import { StreamProblem } from './stream-problem';

type Props = {
  spaceId: string;
  /** null: a new analysis that isn't saved yet (its first answer is on its way or failed). */
  conversationId: string | null;
  stream: ReturnType<typeof useAdvisorStream>;
  onBack: () => void;
  onRetryNew: (period: AdvisorPeriod) => void;
};

const isNotFound = (error: unknown) =>
  typeof error === 'object' && error !== null && 'statusCode' in error && error.statusCode === 404;

export function ConversationView({ spaceId, conversationId, stream, onBack, onRetryNew }: Props) {
  const t = useTranslations('ai.advisor');
  const tc = useTranslations('common');
  const locale = useLocale();
  const detail = useConversation(spaceId, conversationId);
  const [draft, setDraft] = useState('');
  const bottom = useRef<HTMLDivElement>(null);
  const { state, last } = stream;
  const target = state.target;

  const mine =
    target !== null &&
    (conversationId === null
      ? target.kind === 'new'
      : target.kind === 'ask' && target.conversationId === conversationId);
  const live =
    mine && (state.phase === 'waiting' || state.phase === 'streaming' || state.phase === 'saving');
  const problem = mine && (state.phase === 'error' || state.phase === 'aborted');

  const messages = detail.data?.messages ?? [];
  const lastAssistant = messages.findLastIndex((m) => m.role === 'ASSISTANT');
  const period: AdvisorPeriod | null = detail.data
    ? { from: detail.data.periodFrom, to: detail.data.periodTo }
    : target?.kind === 'new'
      ? target.period
      : null;

  // Follow the answer as it grows, and land on the latest message when a chat opens.
  useEffect(() => {
    bottom.current?.scrollIntoView?.({ block: 'nearest' });
  }, [state.text.length, messages.length, state.phase]);

  const send = async (question: string) => {
    if (!conversationId) return;
    setDraft('');
    const result = await stream.ask(conversationId, question);
    // Stopped or failed: nothing was saved, so the question goes back to be sent again.
    if (!result) setDraft((d) => d || question);
  };

  const retry = () => {
    if (target?.kind === 'new') onRetryNew(target.period);
    else if (target?.kind === 'ask') {
      setDraft('');
      void stream.ask(target.conversationId, target.question);
    }
  };

  let history;
  if (conversationId === null) {
    history = null;
  } else if (detail.isError && !detail.isFetching) {
    history = isNotFound(detail.error) ? (
      <li className="text-body text-muted-foreground">{t('notFound')}</li>
    ) : (
      <li>
        <SectionError error={detail.error} onRetry={() => void detail.refetch()} />
      </li>
    );
  } else if (!detail.data) {
    history = (
      <li>
        <LoadingRegion label={tc('loading')} className="flex flex-col gap-4">
          <Skeleton className="h-20" />
          <Skeleton className="ml-auto h-10 w-1/2" />
        </LoadingRegion>
      </li>
    );
  } else {
    history = messages.map((m, i) =>
      m.role === 'USER' ? (
        <UserMessage key={m.id} content={m.content} />
      ) : (
        <AssistantMessage
          key={m.id}
          content={m.content}
          actions={
            <ActionList actions={m.actions} spaceId={spaceId} conversationId={conversationId} />
          }
          meta={i === lastAssistant && last?.conversationId === conversationId ? last.meta : null}
        />
      ),
    );
  }

  return (
    <div className="flex flex-col gap-4 rounded-card border border-border bg-card p-4 shadow-card md:p-6">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label={t('backToChats')}
          className="-ml-1 flex size-8 items-center justify-center rounded-control text-muted-foreground outline-none hover:bg-primary/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 md:hidden"
        >
          <ArrowLeft aria-hidden className="size-5" />
        </button>
        <h2 className="text-h2">{period ? periodTitle(period, locale) : t('title')}</h2>
      </div>

      <ul className="flex flex-col gap-6" aria-busy={live || undefined}>
        {history}
        {live && target?.kind === 'ask' ? <UserMessage content={target.question} /> : null}
        {live ? (
          state.phase === 'waiting' ? (
            <Thinking />
          ) : (
            <AssistantMessage
              content={state.text}
              actions={
                <ActionList
                  actions={state.actions}
                  spaceId={spaceId}
                  conversationId={conversationId ?? ''}
                  pending
                />
              }
              streaming={state.phase === 'streaming'}
            />
          )
        ) : null}
        {problem ? <StreamProblem spaceId={spaceId} state={state} onRetry={retry} /> : null}
      </ul>
      <div ref={bottom} />

      {conversationId && detail.data ? (
        <div className="flex flex-col gap-2">
          <Composer
            value={draft}
            onChange={setDraft}
            onSend={(q) => void send(q)}
            onStop={stream.stop}
            busy={live}
          />
          <p className="text-caption text-muted-foreground">{t('privacy')}</p>
        </div>
      ) : null}
    </div>
  );
}

/** The advisor's proposals under an answer; `pending` while it isn't saved yet. */
function ActionList({
  actions,
  spaceId,
  conversationId,
  pending = false,
}: {
  actions: AiAction[];
  spaceId: string;
  conversationId: string;
  pending?: boolean;
}) {
  if (actions.length === 0) return null;
  return (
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
  );
}
