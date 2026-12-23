'use client';

import { useQueryClient } from '@tanstack/react-query';
import { Camera, History, MessageSquarePlus, Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/shared/lib/utils';
import { SidePanel } from '@/shared/ui/side-panel';
import { SectionError } from '@/shared/ui/section-error';
import { LoadingRegion, Skeleton } from '@/shared/ui/skeleton';
import {
  assistantChatKey,
  fetchAssistantChat,
  useAssistantChat,
  useAssistantChats,
} from '../../api/assistant-queries';
import { useAssistantStream, type SentImage } from '../../api/assistant-stream';
import { ASSISTANT_MESSAGE_MAX, chatToResume, SUGGESTIONS } from '../../lib/assistant';
import { Composer } from '../advisor/composer';
import { AssistantMessage, Thinking, UserMessage } from '../advisor/messages';
import { StreamProblem } from '../advisor/stream-problem';
import { AssistantActions } from './assistant-action';
import { AssistantHistory } from './assistant-history';
import { AttachButton, AttachmentStrip, useAttachments } from './attachments';

const HEADER_BUTTON =
  'flex size-9 items-center justify-center rounded-control text-muted-foreground outline-none hover:bg-primary/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 aria-pressed:bg-primary/10 aria-pressed:text-primary';

const isNotFound = (error: unknown) =>
  typeof error === 'object' && error !== null && 'statusCode' in error && error.statusCode === 404;

/**
 * The dashboard's AI assistant: a floating button and a side panel with the chat. The stream lives
 * here, not in the panel, so closing the panel doesn't cut an answer off: it is there on reopening.
 */
export function AssistantLauncher({ spaceId }: { spaceId: string }) {
  const t = useTranslations('ai.assistant');
  const tc = useTranslations('common');
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  // null: a new chat (nothing sent yet, or its first answer is on its way).
  const [chatId, setChatId] = useState<string | null>(null);
  const [view, setView] = useState<'chat' | 'history'>('chat');
  // On opening: resume today's chat once the list is in.
  const [resuming, setResuming] = useState(false);
  const [draft, setDraft] = useState('');
  const photos = useAttachments();
  const list = useAssistantChats(spaceId, open);
  const detail = useAssistantChat(spaceId, chatId);
  const stream = useAssistantStream(spaceId);
  const { state, last } = stream;
  const target = state.target;
  const bottom = useRef<HTMLDivElement>(null);

  // Adjusted while rendering (not in an effect): the list arriving decides which chat to show.
  if (resuming && (list.data || list.isError)) {
    setResuming(false);
    // No history to resume (failed to load): a new chat still works.
    if (list.data && !target) setChatId(chatToResume(list.data, new Date()));
  }

  // A new chat that failed after its tools changed something is saved: show it (with the error).
  const failedId = state.phase === 'error' && target?.kind === 'new' ? state.conversationId : null;
  useEffect(() => {
    if (!failedId) return;
    void queryClient
      .fetchQuery({
        queryKey: assistantChatKey(spaceId, failedId),
        queryFn: () => fetchAssistantChat(spaceId, failedId),
        staleTime: 0,
      })
      .then(
        () => setChatId((id) => id ?? failedId),
        () => undefined, // not saved: nothing changed, the error alone says it
      );
  }, [failedId, queryClient, spaceId]);

  const mine =
    target !== null &&
    (target.kind === 'new'
      ? chatId === null || chatId === state.conversationId
      : target.conversationId === chatId);
  const live =
    mine && (state.phase === 'waiting' || state.phase === 'streaming' || state.phase === 'saving');
  const problem = mine && (state.phase === 'error' || state.phase === 'aborted');
  const busy = state.phase === 'waiting' || state.phase === 'streaming' || state.phase === 'saving';

  const messages = chatId ? (detail.data?.messages ?? []) : [];
  const lastAssistant = messages.findLastIndex((m) => m.role === 'ASSISTANT');

  useEffect(() => {
    bottom.current?.scrollIntoView?.({ block: 'nearest' });
  }, [state.text.length, state.actions.length, messages.length, state.phase, view]);

  const openPanel = () => {
    setOpen(true);
    setView('chat');
    if (!target) setResuming(true);
  };

  const switchTo = (id: string | null) => {
    // An answer for another chat would be paid for and never read.
    if (busy) stream.dismiss();
    setChatId(id);
    setView('chat');
    setDraft('');
    photos.clear();
  };

  const send = async (question: string, images: SentImage[]) => {
    setDraft('');
    const result = chatId
      ? await stream.ask(chatId, question, images)
      : await stream.start(question, images);
    if (result) {
      setChatId(result.conversationId);
      photos.release(images);
    } else {
      // Stopped or failed: the question and its photos go back to be sent again.
      setDraft((d) => d || question);
      photos.restore(images);
    }
  };

  const retry = () => {
    if (!target) return;
    setDraft('');
    photos.withdraw(target.images);
    void send(target.question, target.images);
  };

  let history;
  if (chatId === null) {
    history =
      live || problem ? null : (
        <li className="flex flex-col gap-4">
          <p className="text-body text-muted-foreground">{t('intro')}</p>
          <div className="flex flex-col gap-2">
            <span className="text-caption font-medium text-muted-foreground">
              {t('suggestionsLabel')}
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={photos.pick}
                className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-left text-caption text-foreground outline-none hover:border-primary hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                <Camera aria-hidden className="size-4 text-muted-foreground" />
                {t('photos.chip')}
              </button>
              {SUGGESTIONS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDraft(t(`suggestions.${key}`))}
                  className="rounded-full border border-border px-3 py-1.5 text-left text-caption text-foreground outline-none hover:border-primary hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  {t(`suggestions.${key}`)}
                </button>
              ))}
            </div>
          </div>
        </li>
      );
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
          <Skeleton className="ml-auto h-10 w-1/2" />
          <Skeleton className="h-20" />
        </LoadingRegion>
      </li>
    );
  } else {
    history = messages.map((m, i) =>
      m.role === 'USER' ? (
        <UserMessage
          key={m.id}
          content={m.content}
          note={m.imageCount > 0 ? t('photos.count', { count: m.imageCount }) : null}
        />
      ) : (
        <AssistantMessage
          key={m.id}
          author={t('author')}
          content={m.content}
          actions={
            <AssistantActions actions={m.actions} spaceId={spaceId} conversationId={chatId} />
          }
          meta={i === lastAssistant && last?.conversationId === chatId ? last.meta : null}
        />
      ),
    );
  }

  const chat = (
    <>
      <ul className="flex flex-col gap-6" aria-busy={live || undefined}>
        {history}
        {live ? (
          <UserMessage
            content={target!.question}
            images={target!.images.map((image, i) => ({
              url: image.url,
              alt: t('photos.photo', { n: i + 1 }),
            }))}
          />
        ) : null}
        {live ? (
          state.phase === 'waiting' ? (
            <Thinking text={t('thinking')} />
          ) : (
            <AssistantMessage
              author={t('author')}
              content={state.text}
              actions={
                <AssistantActions
                  actions={state.actions}
                  spaceId={spaceId}
                  conversationId={state.conversationId ?? ''}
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
    </>
  );

  const canWrite = chatId === null || !!detail.data;

  return (
    <>
      <button
        type="button"
        onClick={openPanel}
        className={cn(
          'fixed right-4 z-30 flex items-center gap-2 rounded-full bg-primary text-primary-foreground shadow-card-raised outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring/50',
          // Phones: a round button above the bottom nav (its height + the home indicator).
          'bottom-[calc(--spacing(24)+env(safe-area-inset-bottom))] size-12 justify-center',
          'md:right-8 md:bottom-8 md:size-auto md:px-5 md:py-3',
        )}
      >
        <Sparkles aria-hidden className="size-5" />
        <span className="sr-only md:not-sr-only md:text-body md:font-medium">{t('open')}</span>
        {busy && !open ? (
          <span
            aria-hidden
            className="absolute -top-0.5 -right-0.5 size-3 animate-pulse rounded-full bg-palette-amber ring-2 ring-card"
          />
        ) : null}
      </button>
      <SidePanel
        open={open}
        onOpenChange={setOpen}
        title={t('title')}
        closeLabel={tc('close')}
        actions={
          <>
            <button
              type="button"
              aria-label={t('history')}
              title={t('history')}
              aria-pressed={view === 'history'}
              onClick={() => setView((v) => (v === 'history' ? 'chat' : 'history'))}
              className={HEADER_BUTTON}
            >
              <History aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              aria-label={t('newChat')}
              title={t('newChat')}
              onClick={() => switchTo(null)}
              className={HEADER_BUTTON}
            >
              <MessageSquarePlus aria-hidden className="size-5" />
            </button>
          </>
        }
        footer={
          view === 'chat' && canWrite && !resuming ? (
            <div className="flex flex-col gap-2">
              {photos.fileInput}
              <Composer
                value={draft}
                onChange={setDraft}
                onSend={(q) => void send(q, photos.take())}
                onStop={stream.stop}
                busy={busy}
                placeholder={photos.items.length ? t('photos.placeholder') : t('placeholder')}
                max={ASSISTANT_MESSAGE_MAX}
                leading={<AttachButton onPick={photos.pick} full={photos.full} />}
                above={
                  <AttachmentStrip
                    items={photos.items}
                    problem={photos.problem}
                    onRemove={photos.remove}
                  />
                }
                hasAttachments={photos.ready.length > 0}
                sendBlocked={photos.processing}
                onFiles={photos.add}
              />
              <p className="text-caption text-muted-foreground">
                {photos.items.length ? t('photos.privacy') : t('privacy')}
              </p>
            </div>
          ) : null
        }
      >
        {view === 'history' ? (
          <AssistantHistory
            spaceId={spaceId}
            selectedId={chatId}
            onOpen={switchTo}
            onDeleted={(id) => {
              if (id === chatId) switchTo(null);
            }}
          />
        ) : resuming ? (
          <LoadingRegion label={tc('loading')} className="flex flex-col gap-4">
            <Skeleton className="h-20" />
          </LoadingRegion>
        ) : (
          chat
        )}
      </SidePanel>
    </>
  );
}
