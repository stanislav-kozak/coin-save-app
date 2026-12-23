import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { components } from '@/generated/api';
import { api } from '@/shared/lib/api-client';
import { getErrorCode } from '@/shared/lib/api-error';

export type ConsentRequest = components['schemas']['OAuthAuthorizationRequestDto'];
export type Grant = components['schemas']['OAuthGrantDto'];

/** The user's connected apps: grants belong to the user (each to one space), so no spaceId. */
export const GRANTS_KEY = ['oauth-grants'] as const;

/** A request is answered once and expires in 10 minutes: never retried, never refetched. */
export function useConsentRequest(requestId: string | null) {
  return useQuery({
    queryKey: ['oauth-request', requestId],
    enabled: !!requestId,
    queryFn: async () => {
      const { data, error } = await api.GET('/api/oauth/requests/{requestId}', {
        params: { path: { requestId: requestId! } },
      });
      if (error) throw error;
      return data;
    },
    retry: false,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
}

/** Allow (with the chosen space) or deny; both answer with the app's own callback to go to. */
export function useAnswerConsent(requestId: string) {
  return useMutation({
    mutationFn: async (
      answer: { approve: true; spaceId: string } | { approve: false },
    ): Promise<string> => {
      const params = { params: { path: { requestId } } };
      const { data, error } = answer.approve
        ? await api.POST('/api/oauth/requests/{requestId}/approve', {
            ...params,
            body: { spaceId: answer.spaceId },
          })
        : await api.POST('/api/oauth/requests/{requestId}/deny', params);
      if (error) throw error;
      return data.redirectUrl;
    },
  });
}

export function useGrants() {
  return useQuery({
    queryKey: GRANTS_KEY,
    queryFn: async () => {
      const { data, error } = await api.GET('/api/oauth/grants');
      if (error) throw error;
      return data;
    },
  });
}

/** Disconnect: the app loses access at once. Already gone (404) counts as done. */
export function useRevokeGrant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await api.DELETE('/api/oauth/grants/{grantId}', {
        params: { path: { grantId: id } },
      });
      if (error && getErrorCode(error) !== 'OAUTH_GRANT_NOT_FOUND') throw error;
    },
    onSuccess: (_data, id) => {
      queryClient.setQueryData<Grant[]>(GRANTS_KEY, (list) => list?.filter((g) => g.id !== id));
      return queryClient.invalidateQueries({ queryKey: GRANTS_KEY });
    },
  });
}
