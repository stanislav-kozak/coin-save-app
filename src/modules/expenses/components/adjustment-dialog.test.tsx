import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test-utils/render';
import { AdjustmentDialog } from './adjustment-dialog';

const del = vi.fn();
vi.mock('@/shared/lib/api-client', () => ({
  api: { DELETE: (...a: unknown[]) => del(...a) },
}));
const notify = vi.fn();
vi.mock('@/shared/ui/toaster', () => ({ notify: (...a: unknown[]) => notify(...a) }));

const adjustment = {
  id: 'a1',
  amount: '-250',
  walletCurrency: 'UAH',
  note: 'Звірка з банком',
  occurredAt: '2026-12-22T09:00:00Z',
};

beforeEach(() => {
  del.mockReset();
  notify.mockReset();
});

describe('AdjustmentDialog', () => {
  it('shows what it changed, offers no edit, and deletes it', async () => {
    del.mockResolvedValue({});
    const onClose = vi.fn();
    const { queryClient } = renderWithProviders(
      <AdjustmentDialog spaceId="sp1" adjustment={adjustment} wallet="Mono" onClose={onClose} />,
    );
    const invalidate = vi.spyOn(queryClient, 'invalidateQueries');
    expect(screen.getByText(/[-−]250,00\s₴ · Mono · /)).toBeInTheDocument();
    expect(screen.getByText('Звірка з банком')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Зберегти' })).toBeNull();
    await userEvent.setup().click(screen.getByRole('button', { name: 'Видалити коригування' }));
    await vi.waitFor(() => expect(onClose).toHaveBeenCalled());
    expect(del).toHaveBeenCalledWith('/api/spaces/{spaceId}/expenses/{expenseId}', {
      params: { path: { spaceId: 'sp1', expenseId: 'a1' } },
    });
    expect(notify).toHaveBeenCalledWith('Запис видалено');
    expect(invalidate).toHaveBeenCalledWith({ queryKey: ['wallets', 'sp1'] });
  });
});
