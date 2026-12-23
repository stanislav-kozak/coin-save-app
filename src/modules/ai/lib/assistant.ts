import type { components } from '@/generated/api';
import { dayKey } from '@/shared/lib/periods';

export type AssistantConversation = components['schemas']['AiAssistantConversationDto'];
export type AssistantConversationDetail = components['schemas']['AiAssistantConversationDetailDto'];
export type AssistantAction = components['schemas']['AiAssistantActionDto'];

/** The longest message the server accepts. */
export const ASSISTANT_MESSAGE_MAX = 2000;

/** Example requests on an empty chat (keys of `ai.assistant.suggestions`). */
export const SUGGESTIONS = ['category', 'income', 'balance', 'recurring'] as const;

/** Proposals the user confirms; everything else the assistant has already done. */
export const isProposal = (action: AssistantAction) =>
  action.type === 'SET_BALANCE' || action.type === 'ADD_INCOME';

/**
 * The chat the panel opens with: the latest one if it was used today (the user is likely still in
 * it), else a new chat. The list comes newest first.
 */
export function chatToResume(list: AssistantConversation[], now: Date): string | null {
  const latest = list[0];
  return latest && dayKey(new Date(latest.updatedAt)) === dayKey(now) ? latest.id : null;
}
