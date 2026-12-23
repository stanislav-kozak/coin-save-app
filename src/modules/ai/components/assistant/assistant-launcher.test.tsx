import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test-utils/render';
import { AssistantLauncher } from './assistant-launcher';

const get = vi.fn();
const post = vi.fn();
const del = vi.fn();
const apiFetch = vi.fn();
vi.mock('@/shared/lib/api-client', () => ({
  api: {
    GET: (...a: unknown[]) => get(...a),
    POST: (...a: unknown[]) => post(...a),
    DELETE: (...a: unknown[]) => del(...a),
  },
  apiFetch: (...a: unknown[]) => apiFetch(...a),
}));
vi.mock('@/shared/i18n/navigation', () => ({
  Link: ({ href, children }: { href: string; children: ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

const LIST = '/api/spaces/{spaceId}/ai/assistant/conversations';
const DETAIL = '/api/spaces/{spaceId}/ai/assistant/conversations/{conversationId}';
const today = new Date().toISOString();
const chat = (id: string, preview: string, updatedAt = today) => ({
  id,
  timeZone: 'Europe/Kyiv',
  preview,
  createdAt: updatedAt,
  updatedAt,
});
const created = {
  id: 'a1',
  type: 'CREATE_CATEGORY',
  status: 'APPLIED',
  walletId: null,
  categoryId: 'cat9',
  recurringId: null,
  name: 'Подарунки',
  walletName: null,
  categoryName: null,
  amount: '2000',
  previousAmount: null,
  currency: 'UAH',
  date: null,
  dayOfMonth: null,
  transactionType: null,
  appliedAt: today,
};
const detail = (id: string, question: string, answer: string, actions: object[] = []) => ({
  ...chat(id, question),
  messages: [
    { id: `${id}-u`, role: 'USER', content: question, actions: [], createdAt: today },
    { id: `${id}-a`, role: 'ASSISTANT', content: answer, actions, createdAt: today },
  ],
});
const done = {
  text: '',
  provider: 'OPENAI',
  model: 'gpt-5-mini',
  inputTokens: 900,
  outputTokens: 80,
  costUsd: '0.0004',
  durationMs: 4200,
};

let chats: object[] = [];
let details: Record<string, object> = {};

beforeEach(() => {
  chats = [];
  details = {};
  for (const m of [get, post, del, apiFetch]) m.mockReset();
  get.mockImplementation(
    async (path: string, init?: { params: { path: Record<string, string> } }) => {
      if (path === '/api/ai/providers') {
        return { data: [{ provider: 'OPENAI', requiresKey: true, available: true, models: [] }] };
      }
      if (path === LIST) return { data: chats };
      if (path === DETAIL) {
        const found = details[init!.params.path.conversationId!];
        return found
          ? { data: found }
          : { error: { statusCode: 404, code: 'AI_CONVERSATION_NOT_FOUND', message: 'x' } };
      }
      return { data: [] };
    },
  );
});

function openStream() {
  let controller!: ReadableStreamDefaultController<Uint8Array>;
  const body = new ReadableStream<Uint8Array>({ start: (c) => void (controller = c) });
  const encoder = new TextEncoder();
  return {
    response: new Response(body, { status: 200, headers: { 'content-type': 'text/event-stream' } }),
    send: (event: string, data: unknown) =>
      controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)),
    close: () => controller.close(),
  };
}

async function openPanel() {
  renderWithProviders(<AssistantLauncher spaceId="s1" />);
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Асистент' }));
  return { user, panel: await screen.findByRole('dialog', { name: 'Асистент' }) };
}

describe('AssistantLauncher', () => {
  it('starts a new chat from a suggestion, streams the answer with what it did, and keeps the chat', async () => {
    const { user, panel } = await openPanel();
    expect(await within(panel).findByText(/Пишіть звичайними словами/)).toBeInTheDocument();
    await user.click(
      within(panel).getByRole('button', { name: 'Створи категорію «Подарунки» з лімітом 2000' }),
    );
    const box = within(panel).getByRole('textbox', { name: 'Що зробити в бюджеті?' });
    expect(box).toHaveValue('Створи категорію «Подарунки» з лімітом 2000');

    const stream = openStream();
    apiFetch.mockResolvedValue(stream.response);
    await user.type(box, '{Enter}');
    await waitFor(() => expect(apiFetch).toHaveBeenCalledOnce());
    const req = apiFetch.mock.calls[0]![0] as Request;
    expect(req.url).toMatch(/\/api\/spaces\/s1\/ai\/assistant\/conversations$/);
    expect(await req.json()).toMatchObject({
      content: 'Створи категорію «Подарунки» з лімітом 2000',
      tz: expect.any(String),
    });
    expect(await within(panel).findByText('Асистент думає…')).toBeInTheDocument();

    stream.send('start', { conversationId: 'c1', messageId: 'm1' });
    stream.send('action', created);
    stream.send('text', { delta: 'Готово, категорію створено.' });
    expect(await within(panel).findByText('Готово, категорію створено.')).toBeInTheDocument();
    expect(
      within(panel).getByText(/^Створено категорію «Подарунки» · ліміт 2\s000\s₴$/),
    ).toBeInTheDocument();

    details.c1 = detail(
      'c1',
      'Створи категорію «Подарунки» з лімітом 2000',
      'Готово, категорію створено.',
      [created],
    );
    chats = [chat('c1', 'Створи категорію «Подарунки» з лімітом 2000')];
    stream.send('done', done);
    stream.close();
    // Saved: the follow-up goes to the same chat.
    expect(await within(panel).findByText(/gpt-5-mini/)).toBeInTheDocument();
    const next = openStream();
    apiFetch.mockResolvedValue(next.response);
    await user.type(box, 'І ліміт на кафе 1500{Enter}');
    await waitFor(() => expect(apiFetch).toHaveBeenCalledTimes(2));
    expect((apiFetch.mock.calls[1]![0] as Request).url).toMatch(
      /\/assistant\/conversations\/c1\/messages$/,
    );
  });

  it("reopens today's chat, and lists, opens and deletes earlier ones", async () => {
    chats = [chat('c2', 'Постав баланс готівки'), chat('c1', 'Старий чат', '2026-11-01T10:00:00Z')];
    details.c2 = detail('c2', 'Постав баланс готівки', 'Пропоную баланс.');
    details.c1 = detail('c1', 'Старий чат', 'Стара відповідь.');
    del.mockResolvedValue({});
    const { user, panel } = await openPanel();
    expect(await within(panel).findByText('Пропоную баланс.')).toBeInTheDocument();

    await user.click(within(panel).getByRole('button', { name: 'Історія' }));
    await user.click(within(panel).getByRole('button', { name: /^Старий чат/ }));
    expect(await within(panel).findByText('Стара відповідь.')).toBeInTheDocument();

    await user.click(within(panel).getByRole('button', { name: 'Історія' }));
    await user.click(within(panel).getByRole('button', { name: 'Видалити чат: Старий чат' }));
    await user.click(screen.getByRole('button', { name: 'Видалити' }));
    await waitFor(() =>
      expect(del).toHaveBeenCalledWith(DETAIL, {
        params: { path: { spaceId: 's1', conversationId: 'c1' } },
      }),
    );
    expect(within(panel).queryByRole('button', { name: /^Старий чат/ })).toBeNull();

    // «New chat» leaves the open one for an empty chat.
    await user.click(within(panel).getByRole('button', { name: 'Новий чат' }));
    expect(within(panel).getByText(/Пишіть звичайними словами/)).toBeInTheDocument();
  });

  it('starts fresh when the last chat was on another day', async () => {
    chats = [chat('c1', 'Учорашнє', '2026-11-01T10:00:00Z')];
    details.c1 = detail('c1', 'Учорашнє', 'Учорашня відповідь.');
    const { panel } = await openPanel();
    expect(await within(panel).findByText(/Пишіть звичайними словами/)).toBeInTheDocument();
    expect(within(panel).queryByText('Учорашня відповідь.')).toBeNull();
  });

  it('explains that the local model cannot act, with a way to add a key', async () => {
    apiFetch.mockResolvedValue(
      new Response(
        JSON.stringify({
          statusCode: 400,
          code: 'AI_PROVIDER_TOOLS_UNSUPPORTED',
          message: 'x',
          details: {},
        }),
        { status: 400, headers: { 'content-type': 'application/json' } },
      ),
    );
    const { user, panel } = await openPanel();
    const box = await within(panel).findByRole('textbox', { name: 'Що зробити в бюджеті?' });
    await user.type(box, 'Створи гаманець{Enter}');
    expect(
      await within(panel).findByText(/Асистенту потрібен ключ OpenAI, Anthropic або Google/),
    ).toBeInTheDocument();
    expect(within(panel).getByRole('link', { name: 'Додати ключ' })).toHaveAttribute(
      'href',
      '/s/s1/profile#ai-title',
    );
    // The message goes back to be sent again.
    expect(box).toHaveValue('Створи гаманець');
  });

  it('opens a new chat that failed after it already changed something, with the error', async () => {
    const stream = openStream();
    apiFetch.mockResolvedValue(stream.response);
    const { user, panel } = await openPanel();
    const box = await within(panel).findByRole('textbox', { name: 'Що зробити в бюджеті?' });
    await user.type(box, 'Створи категорію Подарунки{Enter}');
    await waitFor(() => expect(apiFetch).toHaveBeenCalledOnce());
    stream.send('start', { conversationId: 'c5', messageId: 'm1' });
    stream.send('action', created);
    details.c5 = detail('c5', 'Створи категорію Подарунки', '', [created]);
    chats = [chat('c5', 'Створи категорію Подарунки')];
    stream.send('error', { statusCode: 502, code: 'AI_PROVIDER_ERROR', message: 'x', details: {} });
    stream.close();
    expect(await within(panel).findByRole('alert')).toBeInTheDocument();
    // The saved chat shows what was done before the failure.
    expect(
      await within(panel).findByText(/^Створено категорію «Подарунки» · ліміт 2\s000\s₴$/),
    ).toBeInTheDocument();
  });
});
