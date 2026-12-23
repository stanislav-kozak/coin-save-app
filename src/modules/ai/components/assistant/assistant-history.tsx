'use client';

import { Trash2 } from 'lucide-react';
import { useFormatter, useTranslations } from 'next-intl';
import { useState } from 'react';
import { cn } from '@/shared/lib/utils';
import { ConfirmDialog } from '@/shared/ui/confirm-dialog';
import { SectionError } from '@/shared/ui/section-error';
import { LoadingRegion, Skeleton } from '@/shared/ui/skeleton';
import { useAssistantChats, useDeleteAssistantChat } from '../../api/assistant-queries';
import type { AssistantConversation } from '../../lib/assistant';

type Props = {
  spaceId: string;
  selectedId: string | null;
  onOpen: (id: string) => void;
  /** A chat was deleted (the open one goes back to a new chat). */
  onDeleted: (id: string) => void;
};

/** The assistant's earlier chats, newest first: open one, or delete it. */
export function AssistantHistory({ spaceId, selectedId, onOpen, onDeleted }: Props) {
  const t = useTranslations('ai.assistant');
  const tc = useTranslations('common');
  const format = useFormatter();
  const list = useAssistantChats(spaceId);
  const remove = useDeleteAssistantChat(spaceId);
  const [deleting, setDeleting] = useState<AssistantConversation | null>(null);

  if (list.isError && !list.isFetching) {
    return <SectionError error={list.error} onRetry={() => void list.refetch()} />;
  }
  if (!list.data) {
    return (
      <LoadingRegion label={tc('loading')} className="flex flex-col gap-2">
        {Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} className="h-14" />
        ))}
      </LoadingRegion>
    );
  }
  if (list.data.length === 0) {
    return <p className="text-body text-muted-foreground">{t('historyEmpty')}</p>;
  }
  return (
    <>
      <ul className="flex flex-col gap-1">
        {list.data.map((c) => (
          <li
            key={c.id}
            className={cn(
              'flex items-center gap-1 rounded-control transition-colors',
              c.id === selectedId ? 'bg-primary/10' : 'hover:bg-primary/5',
            )}
          >
            <button
              type="button"
              onClick={() => onOpen(c.id)}
              aria-current={c.id === selectedId ? 'true' : undefined}
              className="flex min-w-0 flex-1 flex-col gap-0.5 rounded-control px-3 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <span className="truncate text-body">{c.preview}</span>
              <span className="text-caption text-muted-foreground">
                {format.dateTime(new Date(c.updatedAt), {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setDeleting(c)}
              aria-label={t('deleteChat', { preview: c.preview })}
              className="mr-1 flex size-8 shrink-0 items-center justify-center rounded-control text-muted-foreground outline-none hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <Trash2 aria-hidden className="size-4" />
            </button>
          </li>
        ))}
      </ul>
      {deleting ? (
        <ConfirmDialog
          title={t('deleteTitle')}
          text={t('deleteText')}
          confirmLabel={t('delete')}
          tone="danger"
          onConfirm={async () => {
            await remove.mutateAsync(deleting.id);
            onDeleted(deleting.id);
          }}
          onClose={() => setDeleting(null)}
        />
      ) : null}
    </>
  );
}
