'use client';

import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from '@/shared/i18n/navigation';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { useConversations } from '../../api/advisor-queries';
import { useAdvisorStream } from '../../api/advisor-stream';
import type { AdvisorPeriod } from '../../lib/advisor';
import { ConversationList } from './conversation-list';
import { ConversationView } from './conversation-view';
import { CountryHint } from './country-hint';
import { NewAnalysisDialog } from './new-analysis-dialog';

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * `/advisor`: the user's chats with the AI advisor. `?c=<id>` opens a chat; `?from=&to=` (the
 * analytics button) starts a new analysis of that period at once, as the click asked for.
 */
export function AdvisorPage({ spaceId }: { spaceId: string }) {
  const t = useTranslations('ai.advisor');
  const search = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const selected = search.get('c');
  const stream = useAdvisorStream(spaceId);
  const list = useConversations(spaceId);
  const [choosing, setChoosing] = useState(false);
  const { start, dismiss } = stream;
  const target = stream.state.target;

  const newOpen = selected === null && target?.kind === 'new';
  const chatOpen = selected !== null || newOpen;

  const startNew = useCallback(
    async (period: AdvisorPeriod) => {
      setChoosing(false);
      if (selected !== null) router.push(pathname);
      const result = await start(period);
      if (result) {
        // Saved: the new chat gets its address (and a reload shows it, without asking again).
        router.replace(`${pathname}?c=${result.conversationId}`);
      }
    },
    [pathname, router, selected, start],
  );

  // From the analytics button: analyse its period once, and drop it from the address so a reload
  // doesn't bill the user's key again.
  const from = search.get('from');
  const to = search.get('to');
  const autoStarted = useRef(false);
  useEffect(() => {
    if (autoStarted.current || !from || !to || !DATE.test(from) || !DATE.test(to)) return;
    autoStarted.current = true;
    router.replace(pathname);
    void startNew({ from, to });
  }, [from, to, pathname, router, startNew]);

  // Another chat was opened while an answer streamed: nobody would read it, so don't pay for it.
  useEffect(() => {
    if (!target) return;
    const belongs = target.kind === 'new' ? selected === null : target.conversationId === selected;
    if (!belongs) dismiss();
  }, [selected, target, dismiss]);

  const back = () => {
    if (newOpen) dismiss();
    else router.push(pathname);
  };

  return (
    <main className="mx-auto flex w-full max-w-240 flex-col gap-6 px-4 py-6 md:py-10">
      <div className={cn('flex flex-col gap-2', chatOpen && 'max-md:hidden')}>
        <h1 className="text-h1">{t('title')}</h1>
        <CountryHint spaceId={spaceId} />
      </div>
      <div className="grid items-start gap-6 md:grid-cols-3">
        <aside className={cn(chatOpen && 'max-md:hidden')}>
          <ConversationList
            spaceId={spaceId}
            selectedId={selected}
            onNew={() => setChoosing(true)}
            onDeleted={(id) => {
              if (id === selected) router.replace(pathname);
            }}
          />
        </aside>
        <section className={cn('md:col-span-2', !chatOpen && 'max-md:hidden')}>
          {chatOpen ? (
            <ConversationView
              key={selected ?? 'new'}
              spaceId={spaceId}
              conversationId={selected}
              stream={stream}
              onBack={back}
              onRetryNew={(period) => void startNew(period)}
            />
          ) : list.data && list.data.length > 0 ? (
            <div className="flex flex-col items-start gap-3 rounded-card border border-border bg-card p-6 shadow-card">
              <p className="text-body text-muted-foreground">{t('pickChat')}</p>
              <Button onClick={() => setChoosing(true)}>{t('newAnalysis')}</Button>
            </div>
          ) : null}
        </section>
      </div>
      {choosing ? (
        <NewAnalysisDialog onStart={(p) => void startNew(p)} onClose={() => setChoosing(false)} />
      ) : null}
    </main>
  );
}
