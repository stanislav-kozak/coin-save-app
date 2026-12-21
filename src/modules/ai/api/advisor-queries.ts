import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/shared/lib/api-client';
import type { AiAction, AiConversation, AiConversationDetail } from '../lib/advisor';

/** A chat is visible only to its author, so these never change through realtime events. */
export const conversationsKey = (spaceId: string) => ['ai-conversations', spaceId] as const;
export const conversationKey = (spaceId: string, id: string) =>
  ['ai-conversation', spaceId, id] as const;

const isNotFound = (error: unknown) =>
  typeof error === 'object' && error !== null && 'statusCode' in error && error.statusCode === 404;

export async function fetchConversation(
  spaceId: string,
  conversationId: string,
): Promise<AiConversationDetail> {
  const { data, error } = await api.GET('/api/spaces/{spaceId}/ai/conversations/{conversationId}', {
    params: { path: { spaceId, conversationId } },
  });
  if (error) throw error;
  return data;
}

export function useConversations(spaceId: string) {
  return useQuery({
    queryKey: conversationsKey(spaceId),
    queryFn: async (): Promise<AiConversation[]> => {
      const { data, error } = await api.GET('/api/spaces/{spaceId}/ai/conversations', {
        params: { path: { spaceId } },
      });
      if (error) throw error;
      return data;
    },
  });
}

export function useConversation(spaceId: string, conversationId: string | null) {
  return useQuery({
    queryKey: conversationKey(spaceId, conversationId ?? ''),
    queryFn: () => fetchConversation(spaceId, conversationId!),
    enabled: conversationId !== null,
    // Someone else's or a deleted chat: asking again won't help.
    retry: (count, error) => !isNotFound(error) && count < 2,
  });
}

export function useDeleteConversation(spaceId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (conversationId: string) => {
      const { error } = await api.DELETE(
        '/api/spaces/{spaceId}/ai/conversations/{conversationId}',
        { params: { path: { spaceId, conversationId } } },
      );
      // Already gone is what the user wanted.
      if (error && !isNotFound(error)) throw error;
    },
    onSuccess: (_data, conversationId) => {
      queryClient.setQueryData<AiConversation[]>(conversationsKey(spaceId), (list) =>
        list?.filter((c) => c.id !== conversationId),
      );
      queryClient.removeQueries({ queryKey: conversationKey(spaceId, conversationId) });
    },
  });
}

const replaceAction = (detail: AiConversationDetail | undefined, action: AiAction) =>
  detail && {
    ...detail,
    messages: detail.messages.map((m) => ({
      ...m,
      actions: m.actions.map((a) => (a.id === action.id ? action : a)),
    })),
  };

/** Applies an advisor's proposal: a new limit or new categories, so the categories are refetched. */
export function useApplyAction(spaceId: string, conversationId: string) {
  const queryClient = useQueryClient();
  const detailKey = conversationKey(spaceId, conversationId);
  return useMutation({
    mutationFn: async (actionId: string) => {
      const { data, error } = await api.POST(
        '/api/spaces/{spaceId}/ai/conversations/{conversationId}/actions/{actionId}/apply',
        { params: { path: { spaceId, conversationId, actionId } } },
      );
      if (error) throw error;
      return data;
    },
    onSuccess: (action) => {
      queryClient.setQueryData<AiConversationDetail>(detailKey, (d) => replaceAction(d, action));
      // The socket's category.changed does this too; this covers a dropped connection.
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: ['categories', spaceId] }),
        queryClient.invalidateQueries({ queryKey: ['analytics', spaceId] }),
      ]);
    },
    onError: (error) => {
      // Applied meanwhile (another tab): show it as applied.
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
