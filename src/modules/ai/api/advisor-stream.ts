import { useCallback } from 'react';
import { userTimeZone } from '@/shared/lib/periods';
import type { AdvisorPeriod, AiAction } from '../lib/advisor';
import { useChatStream, type ChatStreamState } from './chat-stream';
import { conversationKey, conversationsKey, fetchConversation } from './advisor-queries';

export type { StreamPhase, StreamResult } from './chat-stream';

export type StreamTarget =
  | { kind: 'new'; period: AdvisorPeriod }
  | { kind: 'ask'; conversationId: string; question: string };

export type StreamState = ChatStreamState<StreamTarget, AiAction>;

/** The advisor's answers (the server saves nothing on error or stop, not even a new chat). */
export function useAdvisorStream(spaceId: string) {
  const base = `/api/spaces/${encodeURIComponent(spaceId)}/ai/conversations`;
  const { state, last, run, stop, dismiss } = useChatStream<StreamTarget, AiAction>({
    request: (target) =>
      target.kind === 'new'
        ? { url: base, body: { ...target.period, tz: userTimeZone() } }
        : {
            url: `${base}/${encodeURIComponent(target.conversationId)}/messages`,
            body: { content: target.question },
          },
    listKey: conversationsKey(spaceId),
    detailKey: (id) => conversationKey(spaceId, id),
    fetchDetail: (id) => fetchConversation(spaceId, id),
  });

  const start = useCallback((period: AdvisorPeriod) => run({ kind: 'new', period }), [run]);
  const ask = useCallback(
    (conversationId: string, question: string) => run({ kind: 'ask', conversationId, question }),
    [run],
  );
  return { state, last, start, ask, stop, dismiss };
}
