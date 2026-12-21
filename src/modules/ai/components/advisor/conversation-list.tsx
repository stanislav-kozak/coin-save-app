'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { Link } from '@/shared/i18n/navigation';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { ConfirmDialog } from '@/shared/ui/confirm-dialog';
import { EmptyScene } from '@/shared/ui/empty-scene';
import { SectionError } from '@/shared/ui/section-error';
import { LoadingRegion, Skeleton } from '@/shared/ui/skeleton';
import { useConversations, useDeleteConversation } from '../../api/advisor-queries';
import { periodTitle, previewText, type AiConversation } from '../../lib/advisor';

type Props = {
  spaceId: string;
  selectedId: string | null;
  onNew: () => void;
  /** The open chat was deleted. */
  onDeleted: (id: string) => void;
};

export function ConversationList({ spaceId, selectedId, onNew, onDeleted }: Props) {
  const t = useTranslations('ai.advisor');
  const tc = useTranslations('common');
  const list = useConversations(spaceId);
  const remove = useDeleteConversation(spaceId);
  const [deleting, setDeleting] = useState<AiConversation | null>(null);

  let body;
  if (list.isError && !list.isFetching) {
    body = <SectionError error={list.error} onRetry={() => void list.refetch()} />;
  } else if (!list.data) {
    body = (
      <LoadingRegion label={tc('loading')} className="flex flex-col gap-2">
        {Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} className="h-16" />
        ))}
      </LoadingRegion>
    );
  } else if (list.data.length === 0) {
    body = (
      <EmptyScene
        scene="chart"
        title={t('emptyTitle')}
        text={t('emptyText')}
        action={
          <Button className="w-full" onClick={onNew}>
            {t('newAnalysis')}
          </Button>
        }
      />
    );
  } else {
    body = (
      <ul className="flex flex-col gap-1">
        {list.data.map((c) => (
          <ConversationItem
            key={c.id}
            spaceId={spaceId}
            conversation={c}
            active={c.id === selectedId}
            onDelete={() => setDeleting(c)}
          />
        ))}
      </ul>
    );
  }

  return (
    <nav aria-label={t('chats')} className="flex flex-col gap-3">
      {list.data && list.data.length > 0 ? (
        <Button variant="secondary" onClick={onNew}>
          <Plus aria-hidden className="size-4" />
          {t('newAnalysis')}
        </Button>
      ) : null}
      {body}
      {deleting ? (
        <ConfirmDialog
          title={t('deleteTitle')}
          text={t('deleteText')}
          confirmLabel={t('deleteConfirm')}
          tone="danger"
          onConfirm={async () => {
            await remove.mutateAsync(deleting.id);
            onDeleted(deleting.id);
          }}
          onClose={() => setDeleting(null)}
        />
      ) : null}
    </nav>
  );
}

function ConversationItem({
  spaceId,
  conversation: c,
  active,
  onDelete,
}: {
  spaceId: string;
  conversation: AiConversation;
  active: boolean;
  onDelete: () => void;
}) {
  const t = useTranslations('ai.advisor');
  const locale = useLocale();
  const format = useFormatter();
  const title = periodTitle({ from: c.periodFrom, to: c.periodTo }, locale);
  return (
    <li
      className={cn(
        'group relative flex items-start gap-2 rounded-control transition-colors',
        active ? 'bg-primary/10' : 'hover:bg-primary/5',
      )}
    >
      <Link
        href={`/s/${spaceId}/advisor?c=${c.id}`}
        aria-current={active ? 'page' : undefined}
        className="flex min-w-0 flex-1 flex-col gap-1 rounded-control px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        <span className="flex items-baseline justify-between gap-2">
          <span className="truncate text-body font-medium">{title}</span>
          <span className="shrink-0 text-caption text-muted-foreground">
            {format.dateTime(new Date(c.updatedAt), { day: 'numeric', month: 'short' })}
          </span>
        </span>
        <span className="line-clamp-2 text-caption text-muted-foreground">
          {previewText(c.preview)}
        </span>
      </Link>
      <button
        type="button"
        onClick={onDelete}
        aria-label={`${t('deleteChat')}: ${title}`}
        className="mt-2 mr-1 flex size-8 shrink-0 items-center justify-center rounded-control text-muted-foreground outline-none hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring/50 md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100"
      >
        <Trash2 aria-hidden className="size-4" />
      </button>
    </li>
  );
}
