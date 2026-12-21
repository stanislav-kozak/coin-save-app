import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test-utils/render';
import { AiInsightsCard } from './ai-insights';

const get = vi.fn();
const post = vi.fn();
vi.mock('@/shared/lib/api-client', () => ({
  api: { GET: (...a: unknown[]) => get(...a), POST: (...a: unknown[]) => post(...a) },
}));
vi.mock('@/shared/i18n/navigation', () => ({
  Link: ({ href, children }: { href: string; children: ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

const providers = (available: boolean) => [
  {
    provider: 'ANTHROPIC',
    requiresKey: true,
    available,
    keyHint: available ? 'x9Qz' : null,
    model: 'claude-haiku-5-5',
  },
  { provider: 'OPENAI', requiresKey: true, available: false, keyHint: null, model: 'gpt-5-mini' },
  {
    provider: 'GOOGLE',
    requiresKey: true,
    available: false,
    keyHint: null,
    model: 'gemini-3.8-flash',
  },
  { provider: 'OLLAMA', requiresKey: false, available: false, keyHint: null, model: 'gemma3:1b' },
];
const result = {
  text: '- Продукти — 40% витрат\n- Кафе зросло на 15%',
  provider: 'ANTHROPIC',
  model: 'claude-haiku-5-5',
  inputTokens: 900,
  outputTokens: 80,
  costUsd: '0.0002',
  durationMs: 3420,
};
const october = { from: '2026-10-01', to: '2026-10-31' };
const november = { from: '2026-11-01', to: '2026-11-30' };

beforeEach(() => {
  get.mockReset().mockResolvedValue({ data: providers(true) });
  post.mockReset().mockResolvedValue({ data: result });
});
afterEach(() => vi.useRealTimers());

const card = (over: Partial<Parameters<typeof AiInsightsCard>[0]> = {}) => (
  <AiInsightsCard
    spaceId="s1"
    period={october}
    request={1}
    walletFiltered={false}
    onClose={() => {}}
    {...over}
  />
);

describe('AiInsightsCard', () => {
  it('asks for the period once and shows the points with the model, cost and time', async () => {
    renderWithProviders(card());
    expect(await screen.findByText('Продукти — 40% витрат')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText(/^claude-haiku-5-5 · 0,0002\s\$ · 3,4\sс$/)).toBeInTheDocument();
    expect(post).toHaveBeenCalledTimes(1);
    expect(post).toHaveBeenCalledWith('/api/spaces/{spaceId}/ai/insights', {
      params: { path: { spaceId: 's1' } },
      body: { from: '2026-10-01', to: '2026-10-31', tz: expect.any(String) },
    });
  });

  it('says a free answer is free and leaves out an unknown cost', async () => {
    post.mockResolvedValueOnce({ data: { ...result, costUsd: '0' } });
    const { rerender } = renderWithProviders(card());
    expect(await screen.findByText('claude-haiku-5-5 · безкоштовно · 3,4 с')).toBeInTheDocument();
    post.mockResolvedValueOnce({ data: { ...result, costUsd: null } });
    rerender(card({ period: november, request: 2 }));
    expect(await screen.findByText('claude-haiku-5-5 · 3,4 с')).toBeInTheDocument();
  });

  it('sends a user with no key to add one, without asking the model', async () => {
    get.mockResolvedValue({ data: providers(false) });
    renderWithProviders(card());
    expect(
      await screen.findByText('Щоб користуватися AI, додайте свій API-ключ.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Додати ключ' })).toHaveAttribute(
      'href',
      '/s/s1/profile#ai-title',
    );
    expect(post).not.toHaveBeenCalled();
  });

  it('sends to the profile when the server has no provider either', async () => {
    post.mockResolvedValue({
      error: {
        statusCode: 400,
        code: 'AI_PROVIDER_NOT_CONFIGURED',
        message: 'x',
        details: { provider: 'OLLAMA' },
      },
    });
    renderWithProviders(card());
    expect(await screen.findByRole('link', { name: 'Додати ключ' })).toBeInTheDocument();
  });

  it('offers to replace a rejected key, and to try again', async () => {
    post.mockResolvedValueOnce({
      error: { statusCode: 400, code: 'AI_INVALID_API_KEY', message: 'x', details: {} },
    });
    renderWithProviders(card());
    expect(await screen.findByRole('alert')).toHaveTextContent('Провайдер відхилив ключ');
    expect(screen.getByRole('link', { name: 'Замінити ключ' })).toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole('button', { name: 'Спробувати ще' }));
    expect(await screen.findByText('Кафе зросло на 15%')).toBeInTheDocument();
  });

  it('sends to the profile to choose another model when the provider has none such', async () => {
    post.mockResolvedValueOnce({
      error: {
        statusCode: 400,
        code: 'AI_MODEL_NOT_FOUND',
        message: 'x',
        details: { provider: 'OPENAI', model: 'gpt-5-mini', providerStatus: 404 },
      },
    });
    renderWithProviders(card());
    expect(await screen.findByRole('alert')).toHaveTextContent('Провайдер не знайшов цю модель');
    expect(screen.getByRole('link', { name: 'Обрати модель' })).toHaveAttribute(
      'href',
      '/s/s1/profile#ai-title',
    );
  });

  it('tells our own rate limit apart from the provider limiting the key', async () => {
    post.mockResolvedValueOnce({ error: { statusCode: 429, code: 'HTTP_ERROR', message: 'x' } });
    const { rerender } = renderWithProviders(card());
    expect(await screen.findByRole('alert')).toHaveTextContent('Забагато спроб поспіль');
    post.mockResolvedValueOnce({
      error: { statusCode: 429, code: 'AI_RATE_LIMITED', message: 'x', details: {} },
    });
    rerender(card({ period: november, request: 2 }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Провайдер тимчасово обмежує');
  });

  it('never asks by itself when the period changes, and keeps answers already paid for', async () => {
    const { rerender } = renderWithProviders(card());
    await screen.findByText('Продукти — 40% витрат');
    rerender(card({ period: november }));
    expect(
      await screen.findByRole('button', { name: 'Проаналізувати період' }),
    ).toBeInTheDocument();
    expect(post).toHaveBeenCalledTimes(1);
    rerender(card({ period: october }));
    expect(await screen.findByText('Продукти — 40% витрат')).toBeInTheDocument();
    rerender(card({ period: october, request: 2 }));
    expect(post).toHaveBeenCalledTimes(1);
  });

  it('asks again on «Оновити»', async () => {
    renderWithProviders(card());
    await userEvent.setup().click(await screen.findByRole('button', { name: 'Оновити' }));
    await vi.waitFor(() => expect(post).toHaveBeenCalledTimes(2));
  });

  it('warns that a slow answer can take a while', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    post.mockReturnValue(new Promise(() => {}));
    renderWithProviders(card());
    expect(await screen.findByText('Аналізуємо витрати…')).toBeInTheDocument();
    expect(screen.queryByText(/до 1,5 хв/)).not.toBeInTheDocument();
    act(() => vi.advanceTimersByTime(10_000));
    expect(screen.getByText('Локальна модель може думати до 1,5 хв')).toBeInTheDocument();
  });

  it('notes that a wallet filter does not apply', async () => {
    renderWithProviders(card({ walletFiltered: true }));
    expect(
      await screen.findByText(/Інсайти рахуються по всьому простору, без фільтра гаманців\./),
    ).toBeInTheDocument();
  });
});
