import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test-utils/render';
import type { AssistantAction } from '../../lib/assistant';
import { AssistantActions } from './assistant-action';

const post = vi.fn();
vi.mock('@/shared/lib/api-client', () => ({ api: { POST: (...a: unknown[]) => post(...a) } }));

const base: AssistantAction = {
  id: 'x',
  type: 'CREATE_CATEGORY',
  status: 'APPLIED',
  walletId: null,
  categoryId: null,
  recurringId: null,
  name: null,
  walletName: null,
  categoryName: null,
  amount: null,
  previousAmount: null,
  currency: 'UAH',
  date: null,
  dayOfMonth: null,
  transactionType: null,
  transactionCount: null,
  recurringCount: null,
  previousValue: null,
  note: null,
  expenseId: null,
  appliedAt: '2026-12-23T10:00:00Z',
};
const act = (id: string, extra: Partial<AssistantAction>) => ({ ...base, id, ...extra });

const render = (actions: AssistantAction[], pending = false) =>
  renderWithProviders(
    <AssistantActions actions={actions} spaceId="s1" conversationId="c1" pending={pending} />,
  );

beforeEach(() => post.mockReset());

describe('AssistantActions', () => {
  it('describes what the assistant already did, each as a done line', () => {
    render([
      act('1', { type: 'CREATE_CATEGORY', name: 'Подарунки', amount: '2000' }),
      act('2', { type: 'CREATE_CATEGORY', name: 'Хобі' }),
      act('3', { type: 'SET_LIMIT', categoryName: 'Кафе', amount: '1500', previousAmount: '3000' }),
      act('4', { type: 'SET_LIMIT', categoryName: 'Таксі', amount: '800' }),
      act('5', { type: 'SET_LIMIT', categoryName: 'Розваги' }),
      act('6', { type: 'CREATE_WALLET', name: 'Готівка', amount: '1500.5' }),
      act('7', {
        type: 'CREATE_RECURRING',
        name: 'Netflix',
        amount: '300',
        dayOfMonth: 5,
        date: '2027-01-05',
        walletName: 'Mono',
        transactionType: 'EXPENSE',
      }),
    ]);
    for (const text of [
      /^Створено категорію «Подарунки» · ліміт 2\s000\s₴$/,
      /^Створено категорію «Хобі»$/,
      /^Ліміт «Кафе»: 3\s000\s₴ → 1\s500\s₴$/,
      /^Ліміт «Таксі»: 800\s₴$/,
      /^Ліміт «Розваги» знято$/,
      /^Створено гаманець «Готівка» · 1\s500,50\s₴$/,
      /^Регулярний платіж «Netflix» · 300\s₴ щомісяця, 5-го$/,
    ]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
    expect(screen.getByText('з 5 січ. · Mono')).toBeInTheDocument();
    expect(screen.getAllByText('Зроблено:', { exact: false })).toHaveLength(7);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('asks to confirm a proposal, and only once the answer is saved', async () => {
    const balance = act('b1', {
      type: 'SET_BALANCE',
      status: 'PENDING',
      walletName: 'Mono',
      amount: '50000',
      previousAmount: '54455',
      appliedAt: null,
    });
    const { rerender } = render([balance], true);
    expect(screen.getByText(/^Баланс «Mono»: 54\s455\s₴ → 50\s000\s₴$/)).toBeInTheDocument();
    expect(screen.getByText('Пропозиція — застосується після підтвердження')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Підтвердити' })).toBeDisabled();

    rerender(<AssistantActions actions={[balance]} spaceId="s1" conversationId="c1" />);
    post.mockResolvedValue({ data: { ...balance, status: 'APPLIED', previousAmount: '54000' } });
    await userEvent.setup().click(screen.getByRole('button', { name: 'Підтвердити' }));
    expect(post).toHaveBeenCalledWith(
      '/api/spaces/{spaceId}/ai/assistant/conversations/{conversationId}/actions/{actionId}/apply',
      { params: { path: { spaceId: 's1', conversationId: 'c1', actionId: 'b1' } } },
    );
  });

  it('shows an income proposal with its category and date, and a refusal under it', async () => {
    post.mockResolvedValue({
      error: { statusCode: 409, code: 'WALLET_ARCHIVED', message: 'x' },
    });
    render([
      act('i1', {
        type: 'ADD_INCOME',
        status: 'PENDING',
        walletName: 'Mono',
        categoryName: 'Зарплата',
        amount: '40000',
        date: '2026-12-23',
        appliedAt: null,
      }),
    ]);
    expect(screen.getByText(/^Дохід \+40\s000\s₴ на «Mono»$/)).toBeInTheDocument();
    expect(screen.getByText(/^Зарплата · 23 груд\. · Пропозиція/)).toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole('button', { name: 'Підтвердити' }));
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Підтвердити' })).toBeEnabled();
  });

  it('marks a confirmed proposal as applied', () => {
    render([
      act('b2', {
        type: 'SET_BALANCE',
        status: 'APPLIED',
        walletName: 'Mono',
        amount: '50000',
        previousAmount: '54000',
      }),
    ]);
    expect(screen.getByText('Застосовано')).toBeInTheDocument();
    expect(screen.queryByText(/Пропозиція/)).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
  });
  it('describes the category and space actions the assistant did at once', () => {
    render([
      act('a1', { type: 'ARCHIVE_CATEGORY', categoryName: 'Кафе' }),
      act('a2', { type: 'UNARCHIVE_CATEGORY', categoryName: 'Хобі' }),
      act('a3', { type: 'RENAME_SPACE', name: 'Родина', previousValue: 'Тест UAH' }),
    ]);
    expect(screen.getByText('Категорію «Кафе» перенесено в архів')).toBeInTheDocument();
    expect(screen.getByText('Категорію «Хобі» відновлено з архіву')).toBeInTheDocument();
    expect(screen.getByText('Простір перейменовано: «Тест UAH» → «Родина»')).toBeInTheDocument();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('asks to confirm deleting a category and changing the currency, with what they touch', () => {
    render([
      act('d1', {
        type: 'DELETE_CATEGORY',
        status: 'PENDING',
        categoryName: 'Кафе',
        transactionCount: 12,
        recurringCount: 2,
        appliedAt: null,
      }),
      act('d2', {
        type: 'DELETE_CATEGORY',
        status: 'PENDING',
        categoryName: 'Хобі',
        transactionCount: 0,
        recurringCount: 0,
        appliedAt: null,
      }),
      act('c1', {
        type: 'SET_SPACE_CURRENCY',
        status: 'PENDING',
        currency: 'EUR',
        previousValue: 'UAH',
        transactionCount: 341,
        appliedAt: null,
      }),
    ]);
    expect(screen.getByText('Видалення категорії «Кафе»')).toBeInTheDocument();
    expect(
      screen.getByText(/^Без категорії залишаться: 12 записів · 2 регулярні платежі · Пропозиція/),
    ).toBeInTheDocument();
    expect(screen.getByText(/^Записів у категорії немає · Пропозиція/)).toBeInTheDocument();
    expect(screen.getByText('Основна валюта простору: UAH → EUR')).toBeInTheDocument();
    expect(screen.getByText(/^Перерахунок: 341 запис · Пропозиція/)).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Підтвердити' })).toHaveLength(3);
  });

  it('never shows a pending action of an unknown type as done', () => {
    render([act('u1', { type: 'SPLIT_CATEGORY', status: 'PENDING', appliedAt: null })]);
    expect(screen.queryByText('Зроблено:', { exact: false })).toBeNull();
    expect(screen.getByRole('button', { name: 'Підтвердити' })).toBeInTheDocument();
  });
  it('records a typed expense as done, and a receipt expense as a card with its note and day', () => {
    vi.setSystemTime(new Date(2026, 11, 23, 12));
    render([
      act('e1', {
        type: 'ADD_EXPENSE',
        amount: '85',
        categoryName: 'Кафе',
        walletName: 'Mono',
        date: '2026-12-23',
        transactionType: 'EXPENSE',
      }),
      act('e2', {
        type: 'ADD_EXPENSE',
        status: 'PENDING',
        amount: '412.5',
        categoryName: 'Продукти',
        walletName: 'Mono',
        date: '2026-12-21',
        note: 'Сільпо: молоко, хліб',
        transactionType: 'EXPENSE',
        appliedAt: null,
      }),
      act('e3', { type: 'ADD_EXPENSE', amount: '40', walletName: 'Готівка', date: '2026-12-23' }),
    ]);
    expect(screen.getByText(/^Витрата 85\s₴ · «Кафе» · «Mono»$/)).toBeInTheDocument();
    expect(screen.getByText(/^Витрата 412,50\s₴ · «Продукти» · «Mono»$/)).toBeInTheDocument();
    expect(screen.getByText(/^Сільпо: молоко, хліб · 21 груд\. · Пропозиція/)).toBeInTheDocument();
    expect(screen.getByText(/^Витрата 40\s₴ з «Готівка» · без категорії$/)).toBeInTheDocument();
    expect(screen.getAllByText('Зроблено:', { exact: false })).toHaveLength(2);
    expect(screen.getAllByRole('button', { name: 'Підтвердити' })).toHaveLength(1);
    vi.useRealTimers();
  });

  it('shows the note of an income', () => {
    render([
      act('i2', {
        type: 'ADD_INCOME',
        status: 'PENDING',
        amount: '40000',
        walletName: 'Mono',
        categoryName: 'Зарплата',
        note: 'Грудень',
        date: '2026-12-23',
        appliedAt: null,
      }),
    ]);
    expect(screen.getByText(/^Зарплата · Грудень · 23 груд\. · Пропозиція/)).toBeInTheDocument();
  });
});
