import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test-utils/render';
import { WalletDialog } from './wallet-dialog';

const patch = vi.fn();
const get = vi.fn();
const post = vi.fn();
vi.mock('@/shared/lib/api-client', () => ({
  api: {
    PATCH: (...a: unknown[]) => patch(...a),
    GET: (...a: unknown[]) => get(...a),
    POST: (...a: unknown[]) => post(...a),
  },
}));
const notify = vi.fn();
vi.mock('@/shared/ui/toaster', () => ({ notify: (...a: unknown[]) => notify(...a) }));
beforeEach(() => {
  notify.mockReset();
});

const mono = {
  id: 'w1',
  name: 'Mono',
  currency: 'UAH',
  color: '#3b82f6',
  initialBalance: '8240.5',
  balance: '1000',
};

beforeEach(() => {
  patch.mockReset();
  post.mockReset();
  get.mockReset();
  get.mockImplementation(async (path: string) =>
    path === '/api/currencies/rate'
      ? { data: { from: 'UAH', to: 'USD', rate: '0.0241', date: '2026-10-08' } }
      : { data: [] },
  );
});

const renderDialog = (onOpenChange = vi.fn()) =>
  renderWithProviders(
    <WalletDialog spaceId="sp1" wallet={mono} open onOpenChange={onOpenChange} />,
  );

describe('WalletDialog', () => {
  it('edits name, color and initial balance without asking to confirm', async () => {
    patch.mockResolvedValue({ data: mono });
    const onOpenChange = vi.fn();
    renderDialog(onOpenChange);
    const user = userEvent.setup();
    expect(screen.getByLabelText('Валюта')).toHaveValue('UAH');
    expect(screen.getByLabelText('Початковий баланс')).toHaveValue('8240.5');
    await user.clear(screen.getByLabelText('Назва'));
    await user.type(screen.getByLabelText('Назва'), 'Monobank');
    await user.click(screen.getByRole('radio', { name: 'Бурштиновий' }));
    await user.clear(screen.getByLabelText('Початковий баланс'));
    await user.type(screen.getByLabelText('Початковий баланс'), '1 250,50');
    await user.click(screen.getByRole('button', { name: 'Зберегти' }));
    await vi.waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
    expect(patch).toHaveBeenCalledWith('/api/spaces/{spaceId}/wallets/{walletId}', {
      params: { path: { spaceId: 'sp1', walletId: 'w1' } },
      body: { name: 'Monobank', color: '#f59e0b', initialBalance: 1250.5 },
    });
    expect(notify).toHaveBeenCalledWith('Гаманець збережено');
  });

  it('previews a currency change and locks the initial balance', async () => {
    const consoleError = vi.spyOn(console, 'error');
    renderDialog();
    const user = userEvent.setup();
    await user.selectOptions(screen.getByLabelText('Валюта'), 'USD');
    expect(await screen.findByText(/≈\s?24,10\s\$/)).toBeInTheDocument();
    expect(screen.getByLabelText('Початковий баланс')).toBeDisabled();
    expect(screen.getByLabelText('Початковий баланс')).toHaveValue('8240.5');
    // Two different inputs, not one switching from uncontrolled to controlled.
    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });

  it('changes the currency only after confirming, then refreshes everything it touched', async () => {
    patch.mockResolvedValue({ data: { ...mono, currency: 'USD' } });
    const onOpenChange = vi.fn();
    const { queryClient } = renderDialog(onOpenChange);
    const invalidate = vi.spyOn(queryClient, 'invalidateQueries');
    const user = userEvent.setup();
    await user.clear(screen.getByLabelText('Початковий баланс'));
    await user.type(screen.getByLabelText('Початковий баланс'), '5');
    await user.selectOptions(screen.getByLabelText('Валюта'), 'USD');
    await screen.findByText(/≈/);
    await user.click(screen.getByRole('button', { name: 'Зберегти' }));
    expect(screen.getByText(/за сьогоднішнім курсом/)).toBeInTheDocument();
    expect(patch).not.toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Змінити валюту' }));
    await vi.waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
    expect(patch).toHaveBeenCalledWith('/api/spaces/{spaceId}/wallets/{walletId}', {
      params: { path: { spaceId: 'sp1', walletId: 'w1' } },
      body: { currency: 'USD' }, // the balance is converted by the server, not sent
    });
    const keys = invalidate.mock.calls.map((c) => c[0]?.queryKey);
    for (const key of [
      ['wallets', 'sp1'],
      ['expenses', 'sp1'],
      ['analytics', 'sp1'],
      ['recurring', 'sp1'],
    ]) {
      expect(keys).toContainEqual(key);
    }
  });

  it('a half-typed initial balance does not block a currency change', async () => {
    renderDialog();
    const user = userEvent.setup();
    await user.clear(screen.getByLabelText('Початковий баланс'));
    await user.type(screen.getByLabelText('Початковий баланс'), 'abc');
    await user.selectOptions(screen.getByLabelText('Валюта'), 'USD');
    await screen.findByText(/≈/);
    await user.click(screen.getByRole('button', { name: 'Зберегти' }));
    expect(await screen.findByRole('button', { name: 'Змінити валюту' })).toBeInTheDocument();
  });

  it('goes back to the form with its values when the change is cancelled', async () => {
    renderDialog();
    const user = userEvent.setup();
    await user.selectOptions(screen.getByLabelText('Валюта'), 'USD');
    await screen.findByText(/≈/);
    await user.click(screen.getByRole('button', { name: 'Зберегти' }));
    await user.click(screen.getByRole('button', { name: 'Скасувати' }));
    expect(screen.getByLabelText('Валюта')).toHaveValue('USD');
    expect(patch).not.toHaveBeenCalled();
  });

  it('switching back to the wallet currency undoes the change', async () => {
    patch.mockResolvedValue({ data: mono });
    renderDialog();
    const user = userEvent.setup();
    await user.selectOptions(screen.getByLabelText('Валюта'), 'USD');
    await user.selectOptions(screen.getByLabelText('Валюта'), 'UAH');
    expect(screen.queryByText(/≈/)).toBeNull();
    expect(screen.getByLabelText('Початковий баланс')).toBeEnabled();
    await user.clear(screen.getByLabelText('Назва'));
    await user.type(screen.getByLabelText('Назва'), 'Monobank');
    await user.click(screen.getByRole('button', { name: 'Зберегти' }));
    await vi.waitFor(() => expect(patch).toHaveBeenCalled());
    expect(patch.mock.calls[0]![1].body).toEqual({ name: 'Monobank' });
  });

  it('shows why the currency could not be changed', async () => {
    patch.mockResolvedValue({
      error: { statusCode: 503, code: 'CURRENCY_API_UNAVAILABLE', message: 'x' },
    });
    renderDialog();
    const user = userEvent.setup();
    await user.selectOptions(screen.getByLabelText('Валюта'), 'USD');
    await screen.findByText(/≈/);
    await user.click(screen.getByRole('button', { name: 'Зберегти' }));
    await user.click(screen.getByRole('button', { name: 'Змінити валюту' }));
    expect(await screen.findByRole('alert')).not.toHaveTextContent(/^$/);
  });

  it('archives only after confirming', async () => {
    patch.mockResolvedValue({ data: { ...mono, archived: true } });
    renderDialog();
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Архівувати' }));
    expect(screen.getByText(/історія збережеться/)).toBeInTheDocument();
    expect(patch).not.toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Архівувати гаманець' }));
    await vi.waitFor(() =>
      expect(patch).toHaveBeenCalledWith('/api/spaces/{spaceId}/wallets/{walletId}/archive', {
        params: { path: { spaceId: 'sp1', walletId: 'w1' } },
      }),
    );
  });

  it('shows a server refusal in place', async () => {
    patch.mockResolvedValue({ error: { statusCode: 404, code: 'WALLET_NOT_FOUND', message: 'x' } });
    renderDialog();
    await userEvent.setup().click(screen.getByRole('button', { name: 'Зберегти' }));
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(notify).not.toHaveBeenCalled();
  });

  it('sends only what changed, so a wallet without a color keeps none', async () => {
    patch.mockResolvedValue({ data: mono });
    renderWithProviders(
      <WalletDialog spaceId="sp1" wallet={{ ...mono, color: null }} open onOpenChange={vi.fn()} />,
    );
    const user = userEvent.setup();
    const colors = screen.getByRole('radiogroup', { name: 'Колір' });
    for (const radio of within(colors).getAllByRole('radio')) expect(radio).not.toBeChecked();
    await user.type(screen.getByLabelText('Назва'), ' 2');
    await user.click(screen.getByRole('button', { name: 'Зберегти' }));
    await vi.waitFor(() => expect(patch).toHaveBeenCalled());
    expect(patch.mock.calls[0][1].body).toEqual({ name: 'Mono 2' });
  });

  it('changes the icon to a currency symbol, and resets it with «Без іконки»', async () => {
    patch.mockResolvedValue({ data: mono });
    const { unmount } = renderWithProviders(
      <WalletDialog
        spaceId="sp1"
        wallet={{ ...mono, icon: 'i:bank' }}
        open
        onOpenChange={vi.fn()}
      />,
    );
    let user = userEvent.setup();
    let icons = screen.getByRole('radiogroup', { name: 'Іконка' });
    expect(within(icons).getByRole('radio', { name: 'Банк' })).toBeChecked();
    await user.click(within(icons).getByRole('radio', { name: 'USD' }));
    await user.click(screen.getByRole('button', { name: 'Зберегти' }));
    await vi.waitFor(() => expect(patch).toHaveBeenCalled());
    expect(patch.mock.calls[0][1].body).toEqual({ icon: 'c:USD' });
    unmount();

    patch.mockClear();
    renderWithProviders(
      <WalletDialog
        spaceId="sp1"
        wallet={{ ...mono, icon: 'i:bank' }}
        open
        onOpenChange={vi.fn()}
      />,
    );
    user = userEvent.setup();
    icons = screen.getByRole('radiogroup', { name: 'Іконка' });
    await user.click(within(icons).getByRole('radio', { name: 'Без іконки' }));
    await user.click(screen.getByRole('button', { name: 'Зберегти' }));
    await vi.waitFor(() => expect(patch).toHaveBeenCalled());
    expect(patch.mock.calls[0][1].body).toEqual({ icon: null });
  });

  it('draws the icon dark with the switch, keeping it when another icon is picked', async () => {
    patch.mockResolvedValue({ data: mono });
    renderWithProviders(
      <WalletDialog
        spaceId="sp1"
        wallet={{ ...mono, icon: 'i:bank' }}
        open
        onOpenChange={vi.fn()}
      />,
    );
    const user = userEvent.setup();
    const dark = screen.getByRole('switch', { name: 'Темна іконка' });
    expect(dark).not.toBeChecked();
    await user.click(dark);
    await user.click(
      within(screen.getByRole('radiogroup', { name: 'Іконка' })).getByRole('radio', {
        name: 'EUR',
      }),
    );
    await user.click(screen.getByRole('button', { name: 'Зберегти' }));
    await vi.waitFor(() => expect(patch).toHaveBeenCalled());
    expect(patch.mock.calls[0][1].body).toEqual({ icon: 'c:EUR|dark' });
  });

  it('has nothing to darken on a color-only circle', () => {
    renderWithProviders(<WalletDialog spaceId="sp1" wallet={mono} open onOpenChange={vi.fn()} />);
    expect(screen.getByRole('switch', { name: 'Темна іконка' })).toBeDisabled();
  });

  it('sets the current balance as an adjustment, showing the difference first', async () => {
    post.mockResolvedValue({ data: { ...mono, balance: '1250.5' } });
    const onOpenChange = vi.fn();
    const { queryClient } = renderDialog(onOpenChange);
    const invalidate = vi.spyOn(queryClient, 'invalidateQueries');
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Встановити баланс' }));
    const target = screen.getByLabelText('Фактичний баланс');
    expect(target).toHaveValue('1000');
    // Unchanged: nothing to record yet.
    expect(screen.getByText('Баланс уже такий, нічого не зміниться')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Встановити баланс' })).toBeDisabled();
    await user.clear(target);
    await user.type(target, '1 250,50');
    expect(screen.getByText(/Коригування: \+250,50\s₴/)).toBeInTheDocument();
    await user.type(screen.getByLabelText('Нотатка'), 'Звірка');
    await user.click(screen.getByRole('button', { name: 'Встановити баланс' }));
    await vi.waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
    expect(post).toHaveBeenCalledWith('/api/spaces/{spaceId}/wallets/{walletId}/adjust-balance', {
      params: { path: { spaceId: 'sp1', walletId: 'w1' } },
      body: { targetBalance: 1250.5, note: 'Звірка' },
    });
    expect(notify).toHaveBeenCalledWith('Баланс оновлено');
    for (const name of ['wallets', 'expenses', 'analytics']) {
      expect(invalidate).toHaveBeenCalledWith({ queryKey: [name, 'sp1'] });
    }
  });

  it('accepts a negative balance and asks for one when the field is empty', async () => {
    renderDialog();
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Встановити баланс' }));
    const target = screen.getByLabelText('Фактичний баланс');
    await user.clear(target);
    await user.click(screen.getByRole('button', { name: 'Встановити баланс' }));
    expect(await screen.findByText('Вкажіть баланс')).toBeInTheDocument();
    expect(post).not.toHaveBeenCalled();
    await user.type(target, '-200');
    expect(screen.getByText(/Коригування: [-−]1\s?200,00\s₴/)).toBeInTheDocument();
    // Cancel goes back to the wallet form.
    await user.click(screen.getByRole('button', { name: 'Скасувати' }));
    expect(screen.getByLabelText('Назва')).toHaveValue('Mono');
  });
});
