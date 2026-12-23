// @vitest-environment node
import { describe, expect, it, vi } from 'vitest';
import { createEventParser, postEventStream, type StreamEvent } from './event-stream';

function collect(chunks: string[]) {
  const events: StreamEvent[] = [];
  const parser = createEventParser((e) => events.push(e));
  for (const chunk of chunks) parser.push(chunk);
  parser.end();
  return events;
}

describe('createEventParser', () => {
  it('reads named events with JSON data', () => {
    expect(
      collect([
        'event: start\ndata: {"conversationId":"c1"}\n\nevent: text\ndata: {"delta":"Hi"}\n\n',
      ]),
    ).toEqual([
      { event: 'start', data: { conversationId: 'c1' } },
      { event: 'text', data: { delta: 'Hi' } },
    ]);
  });

  it('joins a block split across chunks, at any character', () => {
    const raw = 'event: text\ndata: {"delta":"При"}\n\nevent: text\ndata: {"delta":"віт"}\n\n';
    const whole = collect([raw]);
    for (let i = 1; i < raw.length; i++) {
      expect(collect([raw.slice(0, i), raw.slice(i)])).toEqual(whole);
    }
  });

  it('accepts CRLF, even when a chunk ends between \\r and \\n', () => {
    expect(collect(['event: text\r\ndata: {"delta":"a"}\r', '\n\r\n'])).toEqual([
      { event: 'text', data: { delta: 'a' } },
    ]);
  });

  it('skips comments, empty data and data that is not JSON', () => {
    expect(
      collect([': ping\n\nevent: x\n\nevent: y\ndata: oops\n\nevent: z\ndata: 1\n\n']),
    ).toEqual([{ event: 'z', data: 1 }]);
  });

  it('keeps a last block that has no blank line after it', () => {
    expect(collect(['event: done\ndata: {"text":"ok"}'])).toEqual([
      { event: 'done', data: { text: 'ok' } },
    ]);
  });
});

const sse = (body: string) =>
  new Response(body, { status: 200, headers: { 'content-type': 'text/event-stream' } });

describe('postEventStream', () => {
  it('POSTs JSON and hands over every event', async () => {
    const fetchImpl = vi.fn<(req: Request) => Promise<Response>>(async () =>
      sse('event: text\ndata: {"delta":"x"}\n\n'),
    );
    const onEvent = vi.fn();
    await postEventStream(fetchImpl, 'http://localhost/api/x', { a: 1 }, { onEvent });
    const req = fetchImpl.mock.calls[0]![0];
    expect(req.method).toBe('POST');
    expect(await req.json()).toEqual({ a: 1 });
    expect(onEvent).toHaveBeenCalledWith({ event: 'text', data: { delta: 'x' } });
  });

  it('sends a FormData as multipart, with its own boundary', async () => {
    const fetchImpl = vi.fn<(req: Request) => Promise<Response>>(async () => sse(''));
    const form = new FormData();
    form.append('content', 'чек');
    form.append('images', new Blob(['x'], { type: 'image/jpeg' }), 'receipt-1.jpg');
    await postEventStream(fetchImpl, 'http://localhost/api/x', form, { onEvent: vi.fn() });
    const req = fetchImpl.mock.calls[0]![0];
    expect(req.headers.get('content-type')).toMatch(/^multipart\/form-data; boundary=/);
    const sent = await req.formData();
    expect(sent.get('content')).toBe('чек');
    expect((sent.get('images') as File).name).toBe('receipt-1.jpg');
  });

  it('throws the API error of a plain JSON answer before the stream', async () => {
    const error = {
      statusCode: 400,
      code: 'AI_PROVIDER_NOT_CONFIGURED',
      message: 'x',
      details: {},
    };
    const fetchImpl = async () =>
      new Response(JSON.stringify(error), {
        status: 400,
        headers: { 'content-type': 'application/json' },
      });
    await expect(
      postEventStream(fetchImpl, 'http://localhost/api/x', {}, { onEvent: vi.fn() }),
    ).rejects.toEqual(error);
  });

  it('throws a generic error for a non-JSON failure', async () => {
    const fetchImpl = async () =>
      new Response('<html>', { status: 502, headers: { 'content-type': 'text/html' } });
    await expect(
      postEventStream(fetchImpl, 'http://localhost/api/x', {}, { onEvent: vi.fn() }),
    ).rejects.toMatchObject({ statusCode: 502, code: 'HTTP_ERROR' });
  });

  it('passes the abort signal to the request', async () => {
    const controller = new AbortController();
    const fetchImpl = vi.fn(async (req: Request) => {
      expect(req.signal.aborted).toBe(false);
      controller.abort();
      expect(req.signal.aborted).toBe(true);
      return sse('');
    });
    await postEventStream(
      fetchImpl,
      'http://localhost/api/x',
      {},
      { signal: controller.signal, onEvent: vi.fn() },
    );
    expect(fetchImpl).toHaveBeenCalledOnce();
  });
});
