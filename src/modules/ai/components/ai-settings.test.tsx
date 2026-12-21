import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test-utils/render';
import { AiSettings } from './ai-settings';

const get = vi.fn();
const put = vi.fn();
const patch = vi.fn();
const post = vi.fn();
const del = vi.fn();
vi.mock('@/shared/lib/api-client', () => ({
  api: {
    GET: (...a: unknown[]) => get(...a),
    PUT: (...a: unknown[]) => put(...a),
    PATCH: (...a: unknown[]) => patch(...a),
    POST: (...a: unknown[]) => post(...a),
    DELETE: (...a: unknown[]) => del(...a),
  },
}));

type Model = {
  id: string;
  isDefault: boolean;
  inputPerMTok: string | null;
  outputPerMTok: string | null;
};
const MODELS: Record<string, Model[]> = {
  ANTHROPIC: [
    { id: 'claude-haiku-5-5', isDefault: true, inputPerMTok: '0.10', outputPerMTok: '0.50' },
    { id: 'claude-sonnet-5-5', isDefault: false, inputPerMTok: '2', outputPerMTok: '10' },
  ],
  OPENAI: [
    { id: 'gpt-5.4-mini', isDefault: true, inputPerMTok: '0.75', outputPerMTok: '4.50' },
    { id: 'gpt-6.1-terra', isDefault: false, inputPerMTok: null, outputPerMTok: null },
  ],
  GOOGLE: [
    { id: 'gemini-3.8-flash', isDefault: true, inputPerMTok: '1.50', outputPerMTok: '7.50' },
  ],
  OLLAMA: [{ id: 'gemma3:1b', isDefault: true, inputPerMTok: '0', outputPerMTok: '0' }],
};
type Status = {
  provider: 'ANTHROPIC' | 'OPENAI' | 'GOOGLE' | 'OLLAMA';
  requiresKey: boolean;
  available: boolean;
  keyHint: string | null;
  model: string;
  models: Model[];
};
const status = (provider: Status['provider'], model: string, over: Partial<Status> = {}) => ({
  provider,
  requiresKey: provider !== 'OLLAMA',
  available: false,
  keyHint: null,
  model,
  models: MODELS[provider],
  ...over,
});
let providers: Status[];

const completion = {
  text: 'OK',
  provider: 'ANTHROPIC',
  model: 'claude-haiku-5-5',
  inputTokens: 10,
  outputTokens: 1,
  costUsd: '0.00001',
  durationMs: 1240,
};

beforeEach(() => {
  for (const m of [get, put, patch, post, del]) m.mockReset();
  providers = [
    status('ANTHROPIC', 'claude-haiku-5-5'),
    status('OPENAI', 'gpt-5.4-mini', { available: true, keyHint: 'x9Qz' }),
    status('GOOGLE', 'gemini-3.8-flash'),
    status('OLLAMA', 'gemma3:1b'),
  ];
  get.mockImplementation(async () => ({ data: providers }));
  put.mockImplementation(
    async (
      _p: string,
      { params, body }: { params: { path: { provider: string } }; body: object },
    ) => ({
      data: {
        ...providers.find((p) => p.provider === params.path.provider),
        available: true,
        keyHint: 'abcd',
        ...('model' in body && body.model ? { model: body.model } : {}),
      },
    }),
  );
  patch.mockImplementation(
    async (
      _p: string,
      { params, body }: { params: { path: { provider: string } }; body: { model: string | null } },
    ) => {
      const current = providers.find((p) => p.provider === params.path.provider)!;
      return {
        data: { ...current, model: body.model ?? current.models.find((m) => m.isDefault)!.id },
      };
    },
  );
  post.mockResolvedValue({ data: completion });
  del.mockResolvedValue({ data: undefined });
});

const row = async (name: string) =>
  (await screen.findByText(name)).closest<HTMLElement>('div.border-t')!;

describe('AiSettings', () => {
  it('lists the three key providers and the local model, unavailable here', async () => {
    renderWithProviders(<AiSettings />);
    for (const name of ['Anthropic (Claude)', 'OpenAI (ChatGPT)', 'Google (Gemini)']) {
      expect(await screen.findByText(name)).toBeInTheDocument();
    }
    expect(screen.getByText('Безкоштовна локальна модель')).toBeInTheDocument();
    expect(screen.getByText('Недоступно на цьому сервері')).toBeInTheDocument();
  });

  it('says when the local model is there for everyone', async () => {
    providers[3] = { ...providers[3], available: true };
    renderWithProviders(<AiSettings />);
    expect(await screen.findByText(/Доступна без ключа/)).toBeInTheDocument();
  });

  it('shows a saved key only by its last characters, with its model', async () => {
    renderWithProviders(<AiSettings />);
    const openai = await row('OpenAI (ChatGPT)');
    expect(within(openai).getByText('Ключ …x9Qz')).toBeInTheDocument();
    expect(within(openai).getByLabelText('Модель')).toHaveValue('gpt-5.4-mini');
    expect(within(openai).queryByLabelText('API-ключ')).not.toBeInTheDocument();
    const anthropic = await row('Anthropic (Claude)');
    expect(within(anthropic).getByRole('link', { name: /Де взяти ключ/ })).toHaveAttribute(
      'href',
      'https://console.anthropic.com/settings/keys',
    );
  });

  it('saves a key (trimmed) and checks it right away', async () => {
    renderWithProviders(<AiSettings />);
    const user = userEvent.setup();
    const anthropic = await row('Anthropic (Claude)');
    await user.type(within(anthropic).getByLabelText('API-ключ'), '  sk-ant-12345678  ');
    await user.click(within(anthropic).getByRole('button', { name: 'Зберегти' }));
    await vi.waitFor(() =>
      expect(put).toHaveBeenCalledWith('/api/ai/providers/{provider}/key', {
        params: { path: { provider: 'ANTHROPIC' } },
        body: { apiKey: 'sk-ant-12345678', model: null },
      }),
    );
    expect(post).toHaveBeenCalledWith('/api/ai/test', { body: { provider: 'ANTHROPIC' } });
    expect(await within(anthropic).findByRole('status')).toHaveTextContent(
      'Ключ працює · відповідь за 1,2 с',
    );
    expect(within(anthropic).getByText('Ключ …abcd')).toBeInTheDocument();
  });

  it('offers the models with their prices, the default marked, for a new key', async () => {
    renderWithProviders(<AiSettings />);
    const user = userEvent.setup();
    const anthropic = await row('Anthropic (Claude)');
    const model = within(anthropic).getByLabelText('Модель');
    expect(model).toHaveValue('claude-haiku-5-5');
    expect(
      within(model)
        .getAllByRole('option')
        .map((o) => o.textContent?.replace(/\s/g, ' ')),
    ).toEqual([
      'claude-haiku-5-5 · 0,10 $ / 0,50 $ за 1M токенів — за замовчуванням',
      'claude-sonnet-5-5 · 2,00 $ / 10,00 $ за 1M токенів',
    ]);
    await user.type(within(anthropic).getByLabelText('API-ключ'), 'sk-ant-12345678');
    await user.selectOptions(model, 'claude-sonnet-5-5');
    await user.click(within(anthropic).getByRole('button', { name: 'Зберегти' }));
    await vi.waitFor(() =>
      expect(put).toHaveBeenCalledWith('/api/ai/providers/{provider}/key', {
        params: { path: { provider: 'ANTHROPIC' } },
        body: { apiKey: 'sk-ant-12345678', model: 'claude-sonnet-5-5' },
      }),
    );
  });

  it('changes the model of a saved key without the key, and checks it', async () => {
    renderWithProviders(<AiSettings />);
    const user = userEvent.setup();
    const openai = await row('OpenAI (ChatGPT)');
    const model = within(openai).getByLabelText('Модель');
    // No known price: just the name.
    expect(within(model).getByRole('option', { name: 'gpt-6.1-terra' })).toBeInTheDocument();
    await user.selectOptions(model, 'gpt-6.1-terra');
    await vi.waitFor(() =>
      expect(patch).toHaveBeenCalledWith('/api/ai/providers/{provider}', {
        params: { path: { provider: 'OPENAI' } },
        body: { model: 'gpt-6.1-terra' },
      }),
    );
    await vi.waitFor(() =>
      expect(post).toHaveBeenCalledWith('/api/ai/test', { body: { provider: 'OPENAI' } }),
    );
    expect(model).toHaveValue('gpt-6.1-terra');
    // Back to the default: sent as null, so the key follows the provider's default.
    await user.selectOptions(model, 'gpt-5.4-mini');
    await vi.waitFor(() =>
      expect(patch).toHaveBeenLastCalledWith('/api/ai/providers/{provider}', {
        params: { path: { provider: 'OPENAI' } },
        body: { model: null },
      }),
    );
  });

  it('keeps a model the user chose that is no longer on the list', async () => {
    providers[1] = { ...providers[1], model: 'gpt-5-mini' };
    renderWithProviders(<AiSettings />);
    const openai = await row('OpenAI (ChatGPT)');
    expect(within(openai).getByLabelText('Модель')).toHaveValue('gpt-5-mini');
  });

  it('says when the provider has no such model', async () => {
    post.mockResolvedValue({
      error: { statusCode: 400, code: 'AI_MODEL_NOT_FOUND', message: 'x', details: {} },
    });
    renderWithProviders(<AiSettings />);
    const user = userEvent.setup();
    const openai = await row('OpenAI (ChatGPT)');
    await user.click(within(openai).getByRole('button', { name: 'Перевірити' }));
    expect(await within(openai).findByRole('alert')).toHaveTextContent(
      'Провайдер не знайшов цю модель',
    );
  });

  it.each([
    ['', 'Вставте ключ'],
    ['short', 'Ключ закороткий — перевірте, що скопіювали його повністю'],
    ['sk ant 12345678', 'У ключі не може бути пробілів'],
  ])('refuses the key «%s»', async (key, message) => {
    renderWithProviders(<AiSettings />);
    const user = userEvent.setup();
    const anthropic = await row('Anthropic (Claude)');
    if (key) await user.type(within(anthropic).getByLabelText('API-ключ'), key);
    await user.click(within(anthropic).getByRole('button', { name: 'Зберегти' }));
    expect(await within(anthropic).findByText(message)).toBeInTheDocument();
    expect(put).not.toHaveBeenCalled();
  });

  it('says when the provider rejects a saved key', async () => {
    post.mockResolvedValue({
      error: { statusCode: 400, code: 'AI_INVALID_API_KEY', message: 'x', details: {} },
    });
    renderWithProviders(<AiSettings />);
    const user = userEvent.setup();
    const openai = await row('OpenAI (ChatGPT)');
    await user.click(within(openai).getByRole('button', { name: 'Перевірити' }));
    expect(post).toHaveBeenCalledWith('/api/ai/test', { body: { provider: 'OPENAI' } });
    expect(await within(openai).findByRole('alert')).toHaveTextContent(
      'Провайдер відхилив ключ. Перевірте його або вставте новий.',
    );
  });

  it('replaces a saved key, or lets the user change their mind', async () => {
    renderWithProviders(<AiSettings />);
    const user = userEvent.setup();
    const openai = await row('OpenAI (ChatGPT)');
    await user.click(within(openai).getByRole('button', { name: 'Замінити' }));
    await user.click(within(openai).getByRole('button', { name: 'Скасувати' }));
    expect(within(openai).queryByLabelText('API-ключ')).not.toBeInTheDocument();
    await user.click(within(openai).getByRole('button', { name: 'Замінити' }));
    await user.type(within(openai).getByLabelText('API-ключ'), 'sk-proj-87654321');
    await user.click(within(openai).getByRole('button', { name: 'Зберегти' }));
    await vi.waitFor(() => expect(put).toHaveBeenCalled());
    expect(await within(openai).findByText('Ключ …abcd')).toBeInTheDocument();
  });

  it('removes a key after asking', async () => {
    renderWithProviders(<AiSettings />);
    const user = userEvent.setup();
    const openai = await row('OpenAI (ChatGPT)');
    await user.click(within(openai).getByRole('button', { name: 'Видалити' }));
    const dialog = await screen.findByRole('dialog', { name: 'Видалити ключ OpenAI (ChatGPT)?' });
    // A new list, as from the server (not the cached array changed in place).
    providers = providers.map((p) =>
      p.provider === 'OPENAI' ? { ...p, available: false, keyHint: null } : p,
    );
    await user.click(within(dialog).getByRole('button', { name: 'Видалити' }));
    expect(del).toHaveBeenCalledWith('/api/ai/providers/{provider}/key', {
      params: { path: { provider: 'OPENAI' } },
    });
    expect(await within(openai).findByLabelText('API-ключ')).toBeInTheDocument();
  });

  it('says so when the providers could not be loaded', async () => {
    get.mockResolvedValue({ error: { statusCode: 500, code: 'INTERNAL_ERROR', message: 'x' } });
    renderWithProviders(<AiSettings />);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'У нас щось зламалося. Спробуйте трохи пізніше',
    );
  });
});
