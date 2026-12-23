import { describe, expect, it } from 'vitest';
import {
  chatToResume,
  isProposal,
  type AssistantAction,
  type AssistantConversation,
} from './assistant';

const chat = (id: string, updatedAt: string) =>
  ({
    id,
    timeZone: 'Europe/Kyiv',
    preview: '',
    createdAt: updatedAt,
    updatedAt,
  }) as AssistantConversation;

describe('chatToResume', () => {
  const now = new Date(2026, 11, 23, 15, 0);
  it('resumes the latest chat when it was used today', () => {
    expect(
      chatToResume(
        [chat('a', new Date(2026, 11, 23, 9).toISOString()), chat('b', '2026-12-01T10:00:00Z')],
        now,
      ),
    ).toBe('a');
  });
  it('starts a new chat when the latest one is older, or there is none', () => {
    expect(chatToResume([chat('a', new Date(2026, 11, 22, 23).toISOString())], now)).toBeNull();
    expect(chatToResume([], now)).toBeNull();
  });
});

describe('isProposal', () => {
  it('asks to confirm balances and income only', () => {
    const of = (type: string) => ({ type }) as AssistantAction;
    expect(isProposal(of('SET_BALANCE'))).toBe(true);
    expect(isProposal(of('ADD_INCOME'))).toBe(true);
    for (const type of ['CREATE_CATEGORY', 'SET_LIMIT', 'CREATE_WALLET', 'CREATE_RECURRING']) {
      expect(isProposal(of(type))).toBe(false);
    }
  });
});
