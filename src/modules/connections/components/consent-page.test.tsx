import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test-utils/render';
import { ConsentPage } from './consent-page';

const get = vi.fn();
const post = vi.fn();
vi.mock('@/shared/lib/api-client', () => ({
  api: { GET: (...a: unknown[]) => get(...a), POST: (...a: unknown[]) => post(...a) },
}));
const replace = vi.fn();
vi.mock('@/shared/i18n/navigation', () => ({
  useRouter: () => ({ replace }),
  Link: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

const KEY = 'coinsave.pendingConsent';
const assign = vi.fn();
const request = {
  id: 'req1',
  clientName: 'Claude',
  clientUri: 'https://claude.ai',
  redirectUri: 'https://claude.ai/api/mcp/auth_callback',
  redirectHost: 'claude.ai',
  isLocalhost: false,
  scope: 'coinsave',
  expiresAt: '2026-12-23T12:10:00Z',
  spaces: [
    { id: 'sp1', name: "Сім'я", role: 'OWNER' },
    { id: 'sp2', name: 'Робота', role: 'MEMBER' },
  ],
};
const PATH = '/api/oauth/requests/{requestId}';
const params = { params: { path: { requestId: 'req1' } } };

beforeEach(() => {
  get.mockReset();
  post.mockReset();
  replace.mockReset();
  assign.mockReset();
  localStorage.clear();
  vi.stubGlobal('location', { ...window.location, assign });
});
afterEach(() => vi.unstubAllGlobals());

describe('ConsentPage', () => {
  it('shows who asks and what for, and allows access to the chosen space', async () => {
    localStorage.setItem(KEY, 'req1');
    get.mockResolvedValue({ data: request });
    post.mockResolvedValue({ data: { redirectUrl: 'https://claude.ai/cb?code=x' } });
    renderWithProviders(<ConsentPage requestId="req1" />);
    expect(
      await screen.findByRole('heading', { name: 'Claude хоче підключитися до CoinSave' }),
    ).toBeInTheDocument();
    expect(screen.getByText('claude.ai')).toBeInTheDocument();
    expect(screen.getByText('встановлювати баланс гаманців')).toBeInTheDocument();
    expect(screen.queryByRole('note')).toBeNull(); // not a local app
    expect(localStorage.getItem(KEY)).toBeNull(); // answered here: never resumed again
    const allow = screen.getByRole('button', { name: 'Дозволити' });
    expect(allow).toBeDisabled(); // two spaces: the user picks one
    const user = userEvent.setup();
    await user.click(screen.getByRole('radio', { name: /Робота/ }));
    await user.click(allow);
    await vi.waitFor(() => expect(assign).toHaveBeenCalledWith('https://claude.ai/cb?code=x'));
    expect(get).toHaveBeenCalledWith(PATH, params);
    expect(post).toHaveBeenCalledWith(`${PATH}/approve`, { ...params, body: { spaceId: 'sp2' } });
    // On its way to the app: no second answer.
    expect(screen.getByRole('button', { name: 'Повертаємо до застосунку…' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Відмовити' })).toBeDisabled();
  });

  it('preselects the only space and denies on request', async () => {
    get.mockResolvedValue({ data: { ...request, spaces: [request.spaces[0]] } });
    post.mockResolvedValue({ data: { redirectUrl: 'https://claude.ai/cb?error=access_denied' } });
    renderWithProviders(<ConsentPage requestId="req1" />);
    expect(await screen.findByRole('radio', { name: /Сім'я/ })).toBeChecked();
    expect(screen.getByRole('button', { name: 'Дозволити' })).toBeEnabled();
    await userEvent.setup().click(screen.getByRole('button', { name: 'Відмовити' }));
    await vi.waitFor(() =>
      expect(assign).toHaveBeenCalledWith('https://claude.ai/cb?error=access_denied'),
    );
    expect(post).toHaveBeenCalledWith(`${PATH}/deny`, params);
  });

  it('warns about an app on this computer', async () => {
    get.mockResolvedValue({
      data: {
        ...request,
        clientName: 'Claude Code',
        redirectHost: '127.0.0.1:53682',
        isLocalhost: true,
      },
    });
    renderWithProviders(<ConsentPage requestId="req1" />);
    expect(await screen.findByRole('note')).toHaveTextContent(/на цьому комп'ютері/);
    expect(screen.getByText('127.0.0.1:53682')).toBeInTheDocument();
  });

  it('keeps the request and asks to sign in when there is no session', async () => {
    get.mockResolvedValue({ error: { statusCode: 401, code: 'HTTP_ERROR', message: 'x' } });
    renderWithProviders(<ConsentPage requestId="req1" />);
    await vi.waitFor(() => expect(replace).toHaveBeenCalledWith('/login'));
    expect(localStorage.getItem(KEY)).toBe('req1');
  });

  it('explains an expired request and forgets it', async () => {
    localStorage.setItem(KEY, 'req1');
    get.mockResolvedValue({
      error: { statusCode: 404, code: 'OAUTH_REQUEST_NOT_FOUND', message: 'x' },
    });
    renderWithProviders(<ConsentPage requestId="req1" />);
    expect(await screen.findByRole('heading', { name: 'Посилання застаріло' })).toBeInTheDocument();
    expect(localStorage.getItem(KEY)).toBeNull();
    expect(replace).not.toHaveBeenCalled();
  });

  it('shows the expired screen when the request runs out while the user decides', async () => {
    get.mockResolvedValue({ data: { ...request, spaces: [request.spaces[0]] } });
    post.mockResolvedValue({
      error: { statusCode: 404, code: 'OAUTH_REQUEST_NOT_FOUND', message: 'x' },
    });
    renderWithProviders(<ConsentPage requestId="req1" />);
    await userEvent.setup().click(await screen.findByRole('button', { name: 'Дозволити' }));
    expect(await screen.findByRole('heading', { name: 'Посилання застаріло' })).toBeInTheDocument();
    expect(assign).not.toHaveBeenCalled();
  });

  it('keeps the answer buttons after a refusal it can retry', async () => {
    get.mockResolvedValue({ data: { ...request, spaces: [request.spaces[0]] } });
    post.mockResolvedValue({
      error: { statusCode: 403, code: 'FORBIDDEN_NOT_MEMBER', message: 'x' },
    });
    renderWithProviders(<ConsentPage requestId="req1" />);
    await userEvent.setup().click(await screen.findByRole('button', { name: 'Дозволити' }));
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Дозволити' })).toBeEnabled();
  });

  it('treats a missing request id as expired', () => {
    renderWithProviders(<ConsentPage requestId={null} />);
    expect(screen.getByRole('heading', { name: 'Посилання застаріло' })).toBeInTheDocument();
    expect(get).not.toHaveBeenCalled();
  });
});
