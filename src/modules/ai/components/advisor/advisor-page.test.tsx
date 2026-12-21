import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '@/test-utils/render';
import { AdvisorPage } from './advisor-page';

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

let search = new URLSearchParams();
const replace = vi.fn((href: string) => {
  search = new URLSearchParams(href.split('?')[1] ?? '');
});
const push = vi.fn();
vi.mock('next/navigation', () => ({ useSearchParams: () => search }));
vi.mock('@/shared/i18n/navigation', () => ({
  usePathname: () => '/s/s1/advisor',
  useRouter: () => ({ replace, push }),
  Link: ({ href, children, ...rest }: { href: string; children: ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const providers = (available: boolean) => [
  {
    provider: 'OPENAI',
    requiresKey: true,
    available,
    keyHint: 'x9Qz',
    model: 'gpt-5-mini',
    models: [],
  },
];
const action = {
  id: 'a1',
  type: 'SET_LIMIT',
  status: 'PENDING',
  categoryId: 'cat1',
  categoryName: 'Їжа',
  reason: 'Витрати на їжу стабільно нижчі за ліміт.',
  currency: 'UAH',
  monthlyLimit: '9000',
  previousLimit: '10000',
  categories: [],
  appliedAt: null,
};
const conversation = {
  id: 'c1',
  periodFrom: '2026-12-01',
  periodTo: '2026-12-31',
  timeZone: 'Europe/Kyiv',
  preview: 'Їжа — 40% витрат',
  createdAt: '2026-12-21T10:00:00Z',
  updatedAt: '2026-12-21T10:00:00Z',
};
const detail = (extra: object[] = []) => ({
  ...conversation,
  messages: [
    {
      id: 'm1',
      role: 'ASSISTANT',
      content: '- Їжа — 40% витрат\n- Кафе +15%',
      actions: [action],
      createdAt: '2026-12-21T10:00:00Z',
    },
    ...extra,
  ],
});
const done = {
  text: '',
  provider: 'OPENAI',
  model: 'gpt-5-mini',
  inputTokens: 900,
  outputTokens: 80,
  costUsd: '0.0004',
  durationMs: 6200,
};

let conversations: object[] = [];
let details: Record<string, object> = {};
let available = true;

beforeEach(() => {
  search = new URLSearchParams();
  conversations = [];
  details = {};
  available = true;
  for (const m of [get, post, del, apiFetch, replace, push]) m.mockReset();
  replace.mockImplementation((href: string) => {
    search = new URLSearchParams(href.split('?')[1] ?? '');
  });
  get.mockImplementation(
    async (path: string, init?: { params: { path: Record<string, string> } }) => {
      if (path === '/api/ai/providers') return { data: providers(available) };
      if (path === '/api/spaces/{spaceId}/ai/conversations') return { data: conversations };
      if (path === '/api/spaces/{spaceId}/ai/conversations/{conversationId}') {
        const found = details[init!.params.path.conversationId!];
        return found
          ? { data: found }
          : { error: { statusCode: 404, code: 'AI_CONVERSATION_NOT_FOUND', message: 'x' } };
      }
      if (path === '/api/spaces/{spaceId}') return { data: { id: 's1', country: 'UA' } };
      if (path === '/api/spaces') return { data: [{ id: 's1', role: 'OWNER' }] };
      return { data: [] };
    },
  );
});

/** A `text/event-stream` the test writes to, event by event. */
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

const page = () => renderWithProviders(<AdvisorPage spaceId="s1" />);

describe('AdvisorPage', () => {
  it('invites to a first analysis when there are no chats', async () => {
    page();
    expect(await screen.findByText('Поки що жодного чату')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Новий аналіз' })).toBeInTheDocument();
  });

  it('analyses the period from analytics as it streams, then opens the saved chat', async () => {
    search = new URLSearchParams('from=2026-12-01&to=2026-12-31');
    const stream = openStream();
    apiFetch.mockResolvedValue(stream.response);
    page();

    await waitFor(() => expect(apiFetch).toHaveBeenCalledOnce());
    const req = apiFetch.mock.calls[0]![0] as Request;
    expect(req.url).toMatch(/\/api\/spaces\/s1\/ai\/conversations$/);
    expect(await req.json()).toMatchObject({ from: '2026-12-01', to: '2026-12-31' });
    // A reload must not bill again.
    expect(replace).toHaveBeenCalledWith('/s/s1/advisor');
    expect(screen.getByRole('heading', { name: 'Грудень 2026' })).toBeInTheDocument();
    expect(await screen.findByText('Аналізуємо витрати…')).toBeInTheDocument();

    stream.send('start', { conversationId: 'c1', messageId: 'm1' });
    stream.send('text', { delta: '- Їжа — 40% ' });
    stream.send('text', { delta: 'витрат\n- Ка' });
    expect(await screen.findByText('Ка')).toBeInTheDocument();
    stream.send('action', action);
    // Saved only at the very end: not applicable yet.
    expect(await screen.findByRole('button', { name: 'Застосувати' })).toBeDisabled();

    details.c1 = detail();
    conversations = [conversation];
    stream.send('done', done);
    stream.close();

    await waitFor(() => expect(replace).toHaveBeenLastCalledWith('/s/s1/advisor?c=c1'));
  });

  it('shows a saved chat with its actions, applies one and asks a follow-up', async () => {
    search = new URLSearchParams('c=c1');
    conversations = [conversation];
    details.c1 = detail();
    post.mockResolvedValue({ data: { ...action, status: 'APPLIED', appliedAt: '2026-12-21' } });
    page();
    const user = userEvent.setup();

    expect(await screen.findByText('Кафе +15%')).toBeInTheDocument();
    expect(screen.getByText(/^Ліміт «Їжа»: 9\s000\s₴ \(було 10\s000\s₴\)$/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Застосувати' }));
    expect(post).toHaveBeenCalledWith(
      '/api/spaces/{spaceId}/ai/conversations/{conversationId}/actions/{actionId}/apply',
      { params: { path: { spaceId: 's1', conversationId: 'c1', actionId: 'a1' } } },
    );
    expect(await screen.findByText('Застосовано')).toBeInTheDocument();

    const stream = openStream();
    apiFetch.mockResolvedValue(stream.response);
    const box = screen.getByRole('textbox', { name: 'Запитайте про свої витрати…' });
    await user.type(box, 'Де заощадити?{Enter}');
    await waitFor(() => expect(apiFetch).toHaveBeenCalledOnce());
    const req = apiFetch.mock.calls[0]![0] as Request;
    expect(req.url).toMatch(/\/ai\/conversations\/c1\/messages$/);
    expect(await req.json()).toEqual({ content: 'Де заощадити?' });
    expect(box).toHaveValue('');
    expect(screen.getByText('Де заощадити?')).toBeInTheDocument();

    details.c1 = detail([
      { id: 'm2', role: 'USER', content: 'Де заощадити?', actions: [], createdAt: '2026-12-21' },
      { id: 'm3', role: 'ASSISTANT', content: '- На кафе', actions: [], createdAt: '2026-12-21' },
    ]);
    stream.send('start', { conversationId: 'c1', messageId: 'm3' });
    stream.send('text', { delta: '- На кафе' });
    stream.send('done', done);
    stream.close();
    expect(await screen.findByText(/gpt-5-mini · 0,0004\s\$ · 6,2/)).toBeInTheDocument();
    expect(screen.getAllByText('Де заощадити?')).toHaveLength(1);
  });

  it('stops an answer: nothing is saved and the question comes back', async () => {
    search = new URLSearchParams('c=c1');
    conversations = [conversation];
    details.c1 = detail();
    apiFetch.mockImplementation(
      (req: Request) =>
        new Promise((_resolve, reject) =>
          req.signal.addEventListener('abort', () =>
            reject(new DOMException('Aborted', 'AbortError')),
          ),
        ),
    );
    page();
    const user = userEvent.setup();
    const box = await screen.findByRole('textbox', { name: 'Запитайте про свої витрати…' });
    await user.type(box, 'Чому так багато?{Enter}');
    await user.click(await screen.findByRole('button', { name: 'Зупинити' }));
    expect(
      await screen.findByText('Відповідь зупинено — нічого не збережено.'),
    ).toBeInTheDocument();
    expect(box).toHaveValue('Чому так багато?');
  });

  it('shows a failed first answer with a retry, and no chat is opened', async () => {
    search = new URLSearchParams('from=2026-12-01&to=2026-12-31');
    const stream = openStream();
    apiFetch.mockResolvedValue(stream.response);
    page();
    await waitFor(() => expect(apiFetch).toHaveBeenCalledOnce());
    stream.send('start', { conversationId: 'c9', messageId: 'm9' });
    stream.send('error', { statusCode: 400, code: 'AI_INVALID_API_KEY', message: 'x' });
    stream.close();
    expect(await screen.findByRole('alert')).toHaveTextContent(/ключ/i);
    expect(screen.getByRole('link', { name: 'Замінити ключ' })).toHaveAttribute(
      'href',
      '/s/s1/profile#ai-title',
    );
    expect(replace).not.toHaveBeenCalledWith('/s/s1/advisor?c=c9');

    const again = openStream();
    apiFetch.mockResolvedValue(again.response);
    await userEvent.setup().click(screen.getByRole('button', { name: 'Спробувати ще' }));
    await waitFor(() => expect(apiFetch).toHaveBeenCalledTimes(2));
  });

  it('asks for a key without a request when no provider is available', async () => {
    available = false;
    search = new URLSearchParams('from=2026-12-01&to=2026-12-31');
    page();
    expect(
      await screen.findByText('Щоб користуватися AI, додайте свій API-ключ.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Додати ключ' })).toBeInTheDocument();
    expect(apiFetch).not.toHaveBeenCalled();
  });

  it('starts a new analysis of the month picked in the dialog', async () => {
    conversations = [conversation];
    apiFetch.mockResolvedValue(openStream().response);
    page();
    const user = userEvent.setup();
    await screen.findByText('Їжа — 40% витрат');
    await user.click(screen.getAllByRole('button', { name: 'Новий аналіз' })[0]!);
    const dialog = await screen.findByRole('dialog');
    await user.click(within(dialog).getByLabelText(/Минулий місяць/));
    await user.click(within(dialog).getByRole('button', { name: 'Аналізувати' }));
    await waitFor(() => expect(apiFetch).toHaveBeenCalledOnce());
    const body = await (apiFetch.mock.calls[0]![0] as Request).json();
    expect(body.from).toMatch(/^\d{4}-\d{2}-01$/);
  });

  it('deletes a chat after confirming', async () => {
    conversations = [conversation];
    del.mockResolvedValue({});
    page();
    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: 'Видалити чат: Грудень 2026' }));
    const dialog = await screen.findByRole('dialog');
    expect(del).not.toHaveBeenCalled();
    await user.click(within(dialog).getByRole('button', { name: 'Видалити' }));
    await waitFor(() =>
      expect(del).toHaveBeenCalledWith('/api/spaces/{spaceId}/ai/conversations/{conversationId}', {
        params: { path: { spaceId: 's1', conversationId: 'c1' } },
      }),
    );
    expect(await screen.findByText('Поки що жодного чату')).toBeInTheDocument();
  });

  it('says a chat is gone when its link no longer works', async () => {
    search = new URLSearchParams('c=gone');
    page();
    expect(
      await screen.findByText('Чат не знайдено — можливо, його видалили.'),
    ).toBeInTheDocument();
  });

  it('suggests setting the country when the space has none', async () => {
    get.mockImplementation(async (path: string) => {
      if (path === '/api/spaces/{spaceId}') return { data: { id: 's1', country: null } };
      if (path === '/api/spaces') return { data: [{ id: 's1', role: 'OWNER' }] };
      return { data: [] };
    });
    page();
    expect(await screen.findByRole('link', { name: 'Вказати країну' })).toHaveAttribute(
      'href',
      '/s/s1/settings#space',
    );
  });
});
