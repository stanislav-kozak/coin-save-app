import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test-utils/render';
import type { AiAction } from '../../lib/advisor';
import { ActionCard } from './action-card';

const post = vi.fn();
vi.mock('@/shared/lib/api-client', () => ({
  api: { POST: (...a: unknown[]) => post(...a) },
}));

const base: AiAction = {
  id: 'a1',
  type: 'SET_LIMIT',
  status: 'PENDING',
  categoryId: 'cat1',
  categoryName: 'Food',
  reason: 'Spending is steady below the limit.',
  currency: 'UAH',
  monthlyLimit: '9000',
  previousLimit: null,
  categories: [],
  appliedAt: null,
};

const card = (action: Partial<AiAction>, pending = false) =>
  renderWithProviders(
    <ul>
      <ActionCard
        action={{ ...base, ...action }}
        spaceId="s1"
        conversationId="c1"
        pending={pending}
      />
    </ul>,
    { locale: 'en' },
  );

beforeEach(() => post.mockReset());

describe('ActionCard', () => {
  it('describes a new limit when there was none, with the reason', () => {
    card({});
    expect(screen.getByText('Limit for “Food”: ₴9,000 (no limit now)')).toBeInTheDocument();
    expect(screen.getByText('Spending is steady below the limit.')).toBeInTheDocument();
  });

  it('lists the categories a split creates, with a limit only where there is one', () => {
    card({
      type: 'SPLIT_CATEGORY',
      monthlyLimit: null,
      categories: [
        { name: 'Groceries', monthlyLimit: '7000.50' },
        { name: 'Cafe', monthlyLimit: null },
      ],
    });
    expect(screen.getByText('Split “Food” → Groceries ₴7,000.50, Cafe')).toBeInTheDocument();
  });

  it('waits for the answer to be saved before it can be applied', () => {
    card({}, true);
    expect(screen.getByRole('button', { name: 'Apply' })).toBeDisabled();
  });

  it('shows applied and deleted-category states without a button', () => {
    const { unmount } = card({ status: 'APPLIED', appliedAt: '2026-12-21' });
    expect(screen.getByText('Applied')).toBeInTheDocument();
    expect(screen.queryByRole('button')).toBeNull();
    unmount();
    card({ categoryId: null });
    expect(screen.getByText('Category deleted')).toBeInTheDocument();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('explains a refusal under the card', async () => {
    post.mockResolvedValue({
      error: { statusCode: 409, code: 'CATEGORY_NAME_TAKEN', message: 'x' },
    });
    card({ type: 'SPLIT_CATEGORY', categories: [{ name: 'Cafe', monthlyLimit: null }] });
    await userEvent.setup().click(screen.getByRole('button', { name: 'Apply' }));
    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });
});
