export type StreamEvent = { event: string; data: unknown };

type FetchLike = (input: Request) => Promise<Response>;

/**
 * Splits a `text/event-stream` into events as chunks arrive. A block ends at a blank line; its
 * `event:` names it (default `message`) and its `data:` lines, joined, are JSON. Comments (`:`),
 * other fields and data that isn't JSON are skipped.
 */
export function createEventParser(onEvent: (event: StreamEvent) => void) {
  let buffer = '';

  const emit = (block: string) => {
    let name = 'message';
    const data: string[] = [];
    for (const line of block.split('\n')) {
      if (!line || line.startsWith(':')) continue;
      const colon = line.indexOf(':');
      const field = colon === -1 ? line : line.slice(0, colon);
      const value = colon === -1 ? '' : line.slice(colon + 1).replace(/^ /, '');
      if (field === 'event') name = value;
      else if (field === 'data') data.push(value);
    }
    if (data.length === 0) return;
    try {
      onEvent({ event: name, data: JSON.parse(data.join('\n')) });
    } catch {
      // Not JSON: nothing this client understands.
    }
  };

  return {
    push(chunk: string) {
      buffer += chunk;
      // A lone `\r` at the end may be the first half of `\r\n`: wait for the next chunk.
      const keep = buffer.endsWith('\r') ? 1 : 0;
      const ready = buffer.slice(0, buffer.length - keep).replace(/\r\n?/g, '\n');
      const blocks = ready.split('\n\n');
      buffer = blocks.pop()! + buffer.slice(buffer.length - keep);
      for (const block of blocks) emit(block);
    },
    /** The stream ended: a last block without its blank line still counts. */
    end() {
      const rest = buffer.replace(/\r\n?/g, '\n').trim();
      buffer = '';
      if (rest) emit(rest);
    },
  };
}

/** Same shape as an API error, for failures that carry none (a proxy's HTML page, a dropped stream). */
const httpError = (statusCode: number) => ({
  statusCode,
  code: statusCode === 429 ? 'TOO_MANY_REQUESTS' : 'HTTP_ERROR',
  message: `HTTP ${statusCode}`,
  details: {},
});

/**
 * POSTs JSON (or a `FormData`, for files) and reads the answer as server-sent events (EventSource can't POST). Errors before the
 * stream starts come back as plain JSON and are thrown as that API error. Aborting `signal` cancels
 * the request (an AbortError is thrown).
 */
export async function postEventStream(
  fetchImpl: FetchLike,
  url: string,
  body: unknown,
  { signal, onEvent }: { signal?: AbortSignal; onEvent: (event: StreamEvent) => void },
): Promise<void> {
  // Relative to the page, like fetch(); a Request built outside a document needs it spelled out.
  const href = typeof location === 'undefined' ? url : new URL(url, location.href).href;
  const res = await fetchImpl(
    new Request(href, {
      method: 'POST',
      // FormData sets its own multipart Content-Type (with the boundary).
      headers:
        body instanceof FormData
          ? { Accept: 'text/event-stream' }
          : { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
      body: body instanceof FormData ? body : JSON.stringify(body),
      credentials: 'same-origin',
      signal,
    }),
  );
  const type = res.headers.get('content-type') ?? '';
  if (!res.ok || !type.includes('text/event-stream') || !res.body) {
    let error: unknown = httpError(res.status);
    if (type.includes('application/json')) {
      try {
        error = await res.json();
      } catch {
        // keep the generic error
      }
    }
    throw error;
  }

  const parser = createEventParser(onEvent);
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parser.push(value);
  }
  parser.end();
}
