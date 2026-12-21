import type { components } from '@/generated/api';

export type AiProvider = components['schemas']['AiProvider'];
export type AiKeyProvider = components['schemas']['AiKeyProvider'];
export type AiProviderStatus = components['schemas']['AiProviderStatusDto'];
export type AiCompletion = components['schemas']['AiCompletionResponseDto'];

/** Where the user creates a key for each provider (opened in a new tab). */
export const AI_KEY_CONSOLES: Record<AiKeyProvider, string> = {
  ANTHROPIC: 'https://console.anthropic.com/settings/keys',
  OPENAI: 'https://platform.openai.com/api-keys',
  GOOGLE: 'https://aistudio.google.com/apikey',
};

export const isKeyProvider = (provider: AiProvider): provider is AiKeyProvider =>
  provider !== 'OLLAMA';
