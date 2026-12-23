import { useQueryClient, type QueryKey } from '@tanstack/react-query';
import { useCallback, useEffect, useRef, useState } from 'react';
import { apiFetch } from '@/shared/lib/api-client';
import { postEventStream } from '@/shared/lib/event-stream';
import type { AiCompletion } from '../lib/providers';
import { AI_PROVIDERS_KEY, fetchProviders, NO_AI_PROVIDER } from './ai-queries';

/**
 * `waiting` → `streaming` (text arrives) → `saving` (done; the saved chat is being fetched) → `idle`.
 * `error` and `aborted` are final.
 */
export type StreamPhase = 'idle' | 'waiting' | 'streaming' | 'saving' | 'error' | 'aborted';

export type ChatStreamState<Target, Action> = {
  phase: StreamPhase;
  target: Target | null;
  /** Set by the `start` event: the chat this answer belongs to (a new one gets its id here). */
  conversationId: string | null;
  text: string;
  actions: Action[];
  error: unknown;
};

export type StreamResult = { conversationId: string; meta: AiCompletion };

/** How one chat kind (advisor, assistant) talks to its endpoints. */
export type ChatStreamConfig<Target> = {
  request: (target: Target) => { url: string; body: unknown };
  listKey: QueryKey;
  detailKey: (conversationId: string) => QueryKey;
  fetchDetail: (conversationId: string) => Promise<unknown>;
  /**
   * After a failed answer. `conversationId` is set when the stream started one: the assistant keeps a
   * chat whose tools already changed something, so the list is worth refetching.
   */
  onFailure?: (conversationId: string | undefined) => void;
};

/** The stream ended without `done` or `error` (a dropped connection). */
const CUT_OFF = {
  statusCode: 502,
  code: 'AI_PROVIDER_ERROR',
  message: 'Stream ended early',
  details: {},
};

/**
 * One AI answer at a time, read as it streams in. Every answer is billed to the user's key, so
 * leaving (unmount) or starting another aborts the one on its way.
 */
export function useChatStream<Target, Action>(config: ChatStreamConfig<Target>) {
  const queryClient = useQueryClient();
  const idle: ChatStreamState<Target, Action> = {
    phase: 'idle',
    target: null,
    conversationId: null,
    text: '',
    actions: [],
    error: null,
  };
  const [state, setState] = useState(idle);
  // Cost and timing of the last saved answer, shown under it until the next one starts.
  const [last, setLast] = useState<StreamResult | null>(null);
  const controller = useRef<AbortController | null>(null);
  // The latest config without re-creating `run` (callers pass a fresh object each render).
  const configRef = useRef(config);
  useEffect(() => {
    configRef.current = config;
  });

  // Abort when the page goes away. Deferred one tick: StrictMode's test unmount is followed by a
  // remount, and that must not cancel an answer it started.
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      setTimeout(() => {
        if (!mounted.current) controller.current?.abort();
      }, 0);
    };
  }, []);

  const run = useCallback(
    async (target: Target): Promise<StreamResult | null> => {
      const cfg = configRef.current;
      controller.current?.abort();
      const ctrl = new AbortController();
      controller.current = ctrl;
      const current = () => controller.current === ctrl;
      setState({
        phase: 'waiting',
        target,
        conversationId: null,
        text: '',
        actions: [],
        error: null,
      });
      setLast(null);

      const got: { conversationId?: string; done?: AiCompletion; error?: unknown } = {};
      try {
        // No key at all: say so without a request.
        const providers = await queryClient.fetchQuery({
          queryKey: AI_PROVIDERS_KEY,
          queryFn: fetchProviders,
        });
        if (!providers.some((p) => p.available)) throw NO_AI_PROVIDER;
        const { url, body } = cfg.request(target);
        await postEventStream(apiFetch, url, body, {
          signal: ctrl.signal,
          onEvent: ({ event, data }) => {
            if (!current()) return;
            switch (event) {
              case 'start':
                got.conversationId = (data as { conversationId: string }).conversationId;
                setState((s) => ({
                  ...s,
                  phase: 'streaming',
                  conversationId: got.conversationId ?? null,
                }));
                break;
              case 'text':
                setState((s) => ({
                  ...s,
                  phase: 'streaming',
                  text: s.text + (data as { delta: string }).delta,
                }));
                break;
              case 'action':
                setState((s) => ({ ...s, actions: [...s.actions, data as Action] }));
                break;
              case 'done':
                got.done = data as AiCompletion;
                break;
              case 'error':
                got.error = data;
                break;
            }
          },
        });
        if (got.error) throw got.error;
        if (!got.done || !got.conversationId) throw CUT_OFF;
      } catch (error) {
        if (current()) {
          controller.current = null;
          setState((s) =>
            ctrl.signal.aborted
              ? { ...s, phase: 'aborted', text: '', actions: [] }
              : { ...s, phase: 'error', error, text: '', actions: [] },
          );
        }
        cfg.onFailure?.(got.conversationId);
        return null;
      }

      const conversationId = got.conversationId;
      setState((s) => ({ ...s, phase: 'saving' }));
      // Keep the streamed answer on screen until the saved one is here, so nothing flickers.
      await Promise.allSettled([
        queryClient.invalidateQueries({ queryKey: cfg.listKey }),
        queryClient.fetchQuery({
          queryKey: cfg.detailKey(conversationId),
          queryFn: () => cfg.fetchDetail(conversationId),
          staleTime: 0,
        }),
      ]);
      const result = { conversationId, meta: got.done };
      if (current()) {
        controller.current = null;
        setLast(result);
        setState({
          phase: 'idle',
          target: null,
          conversationId: null,
          text: '',
          actions: [],
          error: null,
        });
      }
      return result;
    },
    [queryClient],
  );

  const stop = useCallback(() => controller.current?.abort(), []);
  const dismiss = useCallback(() => {
    controller.current?.abort();
    controller.current = null;
    setState({
      phase: 'idle',
      target: null,
      conversationId: null,
      text: '',
      actions: [],
      error: null,
    });
  }, []);

  return { state, last, run, stop, dismiss };
}
