import type { components } from '@/generated/api';
import { dayKey } from '@/shared/lib/periods';

export type AssistantConversation = components['schemas']['AiAssistantConversationDto'];
export type AssistantConversationDetail = components['schemas']['AiAssistantConversationDetailDto'];
export type AssistantAction = components['schemas']['AiAssistantActionDto'];

/** The longest message the server accepts. */
export const ASSISTANT_MESSAGE_MAX = 2000;

/** Example requests on an empty chat (keys of `ai.assistant.suggestions`). */
export const SUGGESTIONS = ['expense', 'category', 'income', 'balance', 'recurring'] as const;

/** Types the assistant only proposes; the user confirms them. Everything else is done at once. */
const PROPOSAL_TYPES: ReadonlySet<AssistantAction['type']> = new Set([
  'SET_BALANCE',
  'ADD_INCOME',
  'DELETE_CATEGORY',
  'SET_SPACE_CURRENCY',
]);

/**
 * A proposal card rather than a done line. Still pending counts too: a proposal type added on the
 * server later must never look as if it were already done.
 */
export const isProposal = (action: AssistantAction) =>
  PROPOSAL_TYPES.has(action.type) || action.status === 'PENDING';

/**
 * The chat the panel opens with: the latest one if it was used today (the user is likely still in
 * it), else a new chat. The list comes newest first.
 */
export function chatToResume(list: AssistantConversation[], now: Date): string | null {
  const latest = list[0];
  return latest && dayKey(new Date(latest.updatedAt)) === dayKey(now) ? latest.id : null;
}
