import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/shared/lib/api-client';
import type {
  AssistantAction,
  AssistantConversation,
  AssistantConversationDetail,
} from '../lib/assistant';

/** The user's own chats (not shared with the space), apart from the advisor's. */
export const assistantChatsKey = (spaceId: string) =>
  ['ai-assistant-conversations', spaceId] as const;
export const assistantChatKey = (spaceId: string, id: string) =>
  ['ai-assistant-conversation', spaceId, id] as const;

const isNotFound = (error: unknown) =>
  typeof error === 'object' && error !== null && 'statusCode' in error && error.statusCode === 404;

export async function fetchAssistantChat(
  spaceId: string,
  conversationId: string,
): Promise<AssistantConversationDetail> {
  const { data, error } = await api.GET(
    '/api/spaces/{spaceId}/ai/assistant/conversations/{conversationId}',
    { params: { path: { spaceId, conversationId } } },
  );
  if (error) throw error;
  return data;
}

export function useAssistantChats(spaceId: string, enabled = true) {
  return useQuery({
    queryKey: assistantChatsKey(spaceId),
    enabled,
    queryFn: async (): Promise<AssistantConversation[]> => {
      const { data, error } = await api.GET('/api/spaces/{spaceId}/ai/assistant/conversations', {
        params: { path: { spaceId } },
      });
      if (error) throw error;
      return data;
    },
  });
}

export function useAssistantChat(spaceId: string, conversationId: string | null) {
  return useQuery({
    queryKey: assistantChatKey(spaceId, conversationId ?? ''),
    queryFn: () => fetchAssistantChat(spaceId, conversationId!),
    enabled: conversationId !== null,
    retry: (count, error) => !isNotFound(error) && count < 2,
  });
}

export function useDeleteAssistantChat(spaceId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (conversationId: string) => {
      const { error } = await api.DELETE(
        '/api/spaces/{spaceId}/ai/assistant/conversations/{conversationId}',
        { params: { path: { spaceId, conversationId } } },
      );
      if (error && !isNotFound(error)) throw error;
    },
    onSuccess: (_data, conversationId) => {
      queryClient.setQueryData<AssistantConversation[]>(assistantChatsKey(spaceId), (list) =>
        list?.filter((c) => c.id !== conversationId),
      );
      queryClient.removeQueries({ queryKey: assistantChatKey(spaceId, conversationId) });
    },
  });
}

/** What a confirmed proposal can change: balances, records, totals. */
const MONEY_KEYS = ['wallets', 'expenses', 'analytics', 'categories', 'recurring', 'spaces'];

/** Confirms a proposal (SET_BALANCE / ADD_INCOME); the reply carries the real previous balance. */
export function useConfirmAssistantAction(spaceId: string, conversationId: string) {
  const queryClient = useQueryClient();
  const detailKey = assistantChatKey(spaceId, conversationId);
  return useMutation({
    mutationFn: async (actionId: string) => {
      const { data, error } = await api.POST(
        '/api/spaces/{spaceId}/ai/assistant/conversations/{conversationId}/actions/{actionId}/apply',
        { params: { path: { spaceId, conversationId, actionId } } },
      );
      if (error) throw error;
      return data;
    },
    onSuccess: (action: AssistantAction) => {
      queryClient.setQueryData<AssistantConversationDetail>(
        detailKey,
        (d) =>
          d && {
            ...d,
            messages: d.messages.map((m) => ({
              ...m,
              actions: m.actions.map((a) => (a.id === action.id ? action : a)),
            })),
          },
      );
      // The socket events do this too; this covers a dropped connection.
      return Promise.all(
        MONEY_KEYS.map((name) => queryClient.invalidateQueries({ queryKey: [name, spaceId] })),
      );
    },
    onError: (error) => {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'AI_ACTION_ALREADY_APPLIED'
      ) {
        void queryClient.invalidateQueries({ queryKey: detailKey });
      }
    },
  });
}
