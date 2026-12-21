import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useRef, useState } from 'react';
import { apiFetch } from '@/shared/lib/api-client';
import { postEventStream } from '@/shared/lib/event-stream';
import { userTimeZone } from '@/shared/lib/periods';
import type { AdvisorPeriod, AiAction } from '../lib/advisor';
import type { AiCompletion } from '../lib/providers';
import { AI_PROVIDERS_KEY, fetchProviders, NO_AI_PROVIDER } from './ai-queries';
import { conversationKey, conversationsKey, fetchConversation } from './advisor-queries';

export type StreamTarget =
  | { kind: 'new'; period: AdvisorPeriod }
  | { kind: 'ask'; conversationId: string; question: string };

/**
 * `waiting` → `streaming` (text arrives) → `saving` (done; the saved chat is being fetched) → `idle`.
 * `error` and `aborted` are final: the server saved nothing (not even a new chat).
 */
export type StreamPhase = 'idle' | 'waiting' | 'streaming' | 'saving' | 'error' | 'aborted';

export type StreamState = {
  phase: StreamPhase;
  target: StreamTarget | null;
  text: string;
  actions: AiAction[];
  error: unknown;
};

export type StreamResult = { conversationId: string; meta: AiCompletion };

const IDLE: StreamState = { phase: 'idle', target: null, text: '', actions: [], error: null };

/** The stream ended without `done` or `error` (a dropped connection). */
const CUT_OFF = {
  statusCode: 502,
  code: 'AI_PROVIDER_ERROR',
  message: 'Stream ended early',
  details: {},
};

/**
 * One advisor answer at a time, read as it streams in. Every answer is billed to the user's key, so
 * leaving (unmount) or starting another aborts the one on its way; the server then saves nothing.
 */
export function useAdvisorStream(spaceId: string) {
  const queryClient = useQueryClient();
  const [state, setState] = useState<StreamState>(IDLE);
  // Cost and timing of the last saved answer, shown under it until the next one starts.
  const [last, setLast] = useState<StreamResult | null>(null);
  const controller = useRef<AbortController | null>(null);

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
    async (target: StreamTarget): Promise<StreamResult | null> => {
      controller.current?.abort();
      const ctrl = new AbortController();
      controller.current = ctrl;
      const current = () => controller.current === ctrl;
      setState({ ...IDLE, phase: 'waiting', target });
      setLast(null);

      const got: { conversationId?: string; done?: AiCompletion; error?: unknown } = {};
      try {
        // No key at all: say so without a request (as insights did).
        const providers = await queryClient.fetchQuery({
          queryKey: AI_PROVIDERS_KEY,
          queryFn: fetchProviders,
        });
        if (!providers.some((p) => p.available)) throw NO_AI_PROVIDER;
        const base = `/api/spaces/${encodeURIComponent(spaceId)}/ai/conversations`;
        const [url, body] =
          target.kind === 'new'
            ? [base, { ...target.period, tz: userTimeZone() }]
            : [
                `${base}/${encodeURIComponent(target.conversationId)}/messages`,
                { content: target.question },
              ];
        await postEventStream(apiFetch, url, body, {
          signal: ctrl.signal,
          onEvent: ({ event, data }) => {
            if (!current()) return;
            switch (event) {
              case 'start':
                got.conversationId = (data as { conversationId: string }).conversationId;
                setState((s) => ({ ...s, phase: 'streaming' }));
                break;
              case 'text':
                setState((s) => ({
                  ...s,
                  phase: 'streaming',
                  text: s.text + (data as { delta: string }).delta,
                }));
                break;
              case 'action':
                setState((s) => ({ ...s, actions: [...s.actions, data as AiAction] }));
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
        return null;
      }

      const conversationId = got.conversationId;
      setState((s) => ({ ...s, phase: 'saving' }));
      // Keep the streamed answer on screen until the saved one is here, so nothing flickers.
      await Promise.allSettled([
        queryClient.invalidateQueries({ queryKey: conversationsKey(spaceId) }),
        queryClient.fetchQuery({
          queryKey: conversationKey(spaceId, conversationId),
          queryFn: () => fetchConversation(spaceId, conversationId),
          staleTime: 0,
        }),
      ]);
      const result = { conversationId, meta: got.done };
      if (current()) {
        controller.current = null;
        setLast(result);
        setState(IDLE);
      }
      return result;
    },
    [queryClient, spaceId],
  );

  const start = useCallback((period: AdvisorPeriod) => run({ kind: 'new', period }), [run]);
  const ask = useCallback(
    (conversationId: string, question: string) => run({ kind: 'ask', conversationId, question }),
    [run],
  );
  const stop = useCallback(() => controller.current?.abort(), []);
  const dismiss = useCallback(() => {
    controller.current?.abort();
    controller.current = null;
    setState(IDLE);
  }, []);

  return { state, last, start, ask, stop, dismiss };
}
