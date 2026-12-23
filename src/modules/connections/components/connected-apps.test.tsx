import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test-utils/render';
import { ConnectedApps } from './connected-apps';

const get = vi.fn();
const del = vi.fn();
vi.mock('@/shared/lib/api-client', () => ({
  api: { GET: (...a: unknown[]) => get(...a), DELETE: (...a: unknown[]) => del(...a) },
}));
const notify = vi.fn();
vi.mock('@/shared/ui/toaster', () => ({ notify: (...a: unknown[]) => notify(...a) }));

const grant = {
  id: 'g1',
  clientName: 'Claude',
  clientUri: 'https://claude.ai',
  spaceId: 'sp1',
  spaceName: "Сім'я",
  scope: 'coinsave',
  createdAt: '2026-12-20T10:00:00Z',
  lastUsedAt: null,
};

beforeEach(() => {
  get.mockReset();
  del.mockReset();
  notify.mockReset();
});

describe('ConnectedApps', () => {
  it('explains how to connect Claude when nothing is connected', async () => {
    get.mockResolvedValue({ data: [] });
    renderWithProviders(<ConnectedApps />);
    expect(await screen.findByText(/Поки жоден застосунок не підключений/)).toBeInTheDocument();
    expect(screen.getByText('https://app.coinsavekeeper.com/api/mcp')).toBeInTheDocument();
    expect(
      screen.getByText(
        'claude mcp add --transport http coinsave https://app.coinsavekeeper.com/api/mcp',
      ),
    ).toBeInTheDocument();
  });

  it('copies the connector address', async () => {
    get.mockResolvedValue({ data: [] });
    renderWithProviders(<ConnectedApps />);
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
    const [copyUrl] = await screen.findAllByRole('button', { name: 'Копіювати' });
    await user.click(copyUrl);
    expect(writeText).toHaveBeenCalledWith('https://app.coinsavekeeper.com/api/mcp');
    expect(await screen.findByText('Скопійовано')).toBeInTheDocument();
  });

  it('lists connected apps and disconnects one after confirming', async () => {
    get.mockResolvedValue({ data: [grant] });
    del.mockResolvedValue({});
    renderWithProviders(<ConnectedApps />);
    expect(await screen.findByText("Простір: Сім'я")).toBeInTheDocument();
    expect(screen.getByText('· claude.ai')).toBeInTheDocument();
    expect(screen.getByText(/ще не використовувався/)).toBeInTheDocument();
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Відключити Claude' }));
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveTextContent("Claude одразу втратить доступ до простору «Сім'я»");
    get.mockResolvedValue({ data: [] });
    await user.click(within(dialog).getByRole('button', { name: 'Відключити' }));
    await vi.waitFor(() => expect(notify).toHaveBeenCalledWith('Застосунок відключено'));
    expect(del).toHaveBeenCalledWith('/api/oauth/grants/{grantId}', {
      params: { path: { grantId: 'g1' } },
    });
    expect(await screen.findByText(/Поки жоден застосунок/)).toBeInTheDocument();
  });

  it('treats an app that is already gone as disconnected', async () => {
    get.mockResolvedValue({ data: [grant] });
    del.mockResolvedValue({
      error: { statusCode: 404, code: 'OAUTH_GRANT_NOT_FOUND', message: 'x' },
    });
    renderWithProviders(<ConnectedApps />);
    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: 'Відключити Claude' }));
    get.mockResolvedValue({ data: [] });
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', { name: 'Відключити' }),
    );
    await vi.waitFor(() => expect(notify).toHaveBeenCalledWith('Застосунок відключено'));
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
