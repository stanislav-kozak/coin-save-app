import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { userTimeZone } from '@/shared/lib/periods';
import type { AssistantAction } from '../lib/assistant';
import { assistantChatKey, assistantChatsKey, fetchAssistantChat } from './assistant-queries';
import { useChatStream, type ChatStreamState } from './chat-stream';

export type AssistantTarget =
  { kind: 'new'; question: string } | { kind: 'ask'; conversationId: string; question: string };

export type AssistantStreamState = ChatStreamState<AssistantTarget, AssistantAction>;

/**
 * The assistant's answers. Unlike the advisor, a failed answer may leave a saved chat: the changes
 * its tools already made stay, so the chat (and the dashboard) are refetched after a failure.
 */
export function useAssistantStream(spaceId: string) {
  const queryClient = useQueryClient();
  const base = `/api/spaces/${encodeURIComponent(spaceId)}/ai/assistant/conversations`;
  const { state, last, run, stop, dismiss } = useChatStream<AssistantTarget, AssistantAction>({
    request: (target) => ({
      url:
        target.kind === 'new'
          ? base
          : `${base}/${encodeURIComponent(target.conversationId)}/messages`,
      body: { content: target.question, tz: userTimeZone() },
    }),
    listKey: assistantChatsKey(spaceId),
    detailKey: (id) => assistantChatKey(spaceId, id),
    fetchDetail: (id) => fetchAssistantChat(spaceId, id),
    onFailure: (conversationId) => {
      void queryClient.invalidateQueries({ queryKey: assistantChatsKey(spaceId) });
      if (conversationId) {
        void queryClient.invalidateQueries({ queryKey: assistantChatKey(spaceId, conversationId) });
      }
    },
  });

  const start = useCallback((question: string) => run({ kind: 'new', question }), [run]);
  const ask = useCallback(
    (conversationId: string, question: string) => run({ kind: 'ask', conversationId, question }),
    [run],
  );
  return { state, last, start, ask, stop, dismiss };
}
