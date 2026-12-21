import { useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { api } from '@/shared/lib/api-client';
import type { AiKeyProvider, AiProvider, AiProviderStatus } from '../lib/providers';

/** The user's AI providers: keys belong to the user, not a space, so the key has no spaceId. */
export const AI_PROVIDERS_KEY = ['ai-providers'] as const;

export async function fetchProviders(): Promise<AiProviderStatus[]> {
  const { data, error } = await api.GET('/api/ai/providers');
  if (error) throw error;
  return data;
}

export function useAiProviders() {
  return useQuery({ queryKey: AI_PROVIDERS_KEY, queryFn: fetchProviders });
}

const replaceStatus = (queryClient: QueryClient, status: AiProviderStatus) =>
  queryClient.setQueryData<AiProviderStatus[]>(AI_PROVIDERS_KEY, (list) =>
    list?.map((item) => (item.provider === status.provider ? status : item)),
  );

export function useSetAiKey() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      provider,
      apiKey,
      model,
    }: {
      provider: AiKeyProvider;
      apiKey: string;
      /** `null`: the provider's default (also resets a model chosen before). */
      model?: string | null;
    }) => {
      const { data, error } = await api.PUT('/api/ai/providers/{provider}/key', {
        params: { path: { provider } },
        body: { apiKey, ...(model !== undefined ? { model } : {}) },
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (status) => replaceStatus(queryClient, status),
  });
}

/** Another model for a saved key (`null`: back to the provider's default), without the key again. */
export function useSetAiModel() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ provider, model }: { provider: AiKeyProvider; model: string | null }) => {
      const { data, error } = await api.PATCH('/api/ai/providers/{provider}', {
        params: { path: { provider } },
        body: { model },
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (status) => replaceStatus(queryClient, status),
  });
}

export function useDeleteAiKey() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (provider: AiKeyProvider) => {
      const { error } = await api.DELETE('/api/ai/providers/{provider}/key', {
        params: { path: { provider } },
      });
      if (error) throw error;
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: AI_PROVIDERS_KEY }),
  });
}

/** A short round trip to the provider («OK»): the key is not checked when it's saved. */
export function useTestAiProvider() {
  return useMutation({
    mutationFn: async (provider: AiProvider) => {
      const { data, error } = await api.POST('/api/ai/test', { body: { provider } });
      if (error) throw error;
      return data;
    },
  });
}

/** Same shape as an API error, so the UI shows it like the server's own. */
export const NO_AI_PROVIDER = {
  statusCode: 400,
  code: 'AI_PROVIDER_NOT_CONFIGURED',
  message: 'No AI provider is available',
  details: {},
} as const;

export const isNoProviderError = (error: unknown) =>
  typeof error === 'object' &&
  error !== null &&
  'code' in error &&
  error.code === 'AI_PROVIDER_NOT_CONFIGURED';
