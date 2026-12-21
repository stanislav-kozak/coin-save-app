import type { components } from '@/generated/api';

export type AiProvider = components['schemas']['AiProvider'];
export type AiKeyProvider = components['schemas']['AiKeyProvider'];
export type AiProviderStatus = components['schemas']['AiProviderStatusDto'];
export type AiCompletion = components['schemas']['AiCompletionResponseDto'];
export type AiModelOption = components['schemas']['AiModelOptionDto'];

/** Where the user creates a key for each provider (opened in a new tab). */
export const AI_KEY_CONSOLES: Record<AiKeyProvider, string> = {
  ANTHROPIC: 'https://console.anthropic.com/settings/keys',
  OPENAI: 'https://platform.openai.com/api-keys',
  GOOGLE: 'https://aistudio.google.com/apikey',
};

export const isKeyProvider = (provider: AiProvider): provider is AiKeyProvider =>
  provider !== 'OLLAMA';

/**
 * The models to offer for a provider: the server's list (default first), plus the current model when
 * the user picked one that isn't on it (so the menu never shows a model they don't have).
 */
export function modelOptions(status: AiProviderStatus): AiModelOption[] {
  if (status.models.some((m) => m.id === status.model)) return status.models;
  return [
    ...status.models,
    { id: status.model, isDefault: false, inputPerMTok: null, outputPerMTok: null },
  ];
}
