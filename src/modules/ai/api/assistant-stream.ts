import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { userTimeZone } from '@/shared/lib/periods';
import type { AssistantAction } from '../lib/assistant';
import { assistantChatKey, assistantChatsKey, fetchAssistantChat } from './assistant-queries';
import { useChatStream, type ChatStreamState } from './chat-stream';

/** A photo sent with a message: the prepared JPEG and its preview. */
export type SentImage = { id: string; blob: Blob; url: string };

export type AssistantTarget = (
  { kind: 'new'; question: string } | { kind: 'ask'; conversationId: string; question: string }
) & { images: SentImage[] };

/** JSON as before; with photos, a multipart form (the same fields, plus `images`). */
function messageBody(question: string, images: SentImage[]) {
  if (images.length === 0) return { content: question, tz: userTimeZone() };
  const form = new FormData();
  if (question) form.append('content', question);
  form.append('tz', userTimeZone());
  images.forEach((image, i) => form.append('images', image.blob, `receipt-${i + 1}.jpg`));
  return form;
}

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
      body: messageBody(target.question, target.images),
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

  const start = useCallback(
    (question: string, images: SentImage[] = []) => run({ kind: 'new', question, images }),
    [run],
  );
  const ask = useCallback(
    (conversationId: string, question: string, images: SentImage[] = []) =>
      run({ kind: 'ask', conversationId, question, images }),
    [run],
  );
  return { state, last, start, ask, stop, dismiss };
}
