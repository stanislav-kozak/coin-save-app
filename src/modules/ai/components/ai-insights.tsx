'use client';

import { Sparkles, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Link } from '@/shared/i18n/navigation';
import { getErrorCode } from '@/shared/lib/api-error';
import { BrandMark } from '@/shared/ui/brand-mark';
import { Button } from '@/shared/ui/button';
import { isNoProviderError, useAiInsights } from '../api/ai-queries';
import { formatDuration, formatUsd } from '../lib/format';
import { parseInsightsText } from '../lib/insights-text';
import type { AiCompletion } from '../lib/providers';

/** After this long a request is likely the slow local model: say it can take a while. */
const SLOW_AFTER_MS = 10_000;

export function AiInsightsButton({
  disabled,
  onClick,
}: {
  disabled?: boolean;
  onClick: () => void;
}) {
  const t = useTranslations('ai.insights');
  return (
    <Button variant="secondary" disabled={disabled} onClick={onClick}>
      <Sparkles aria-hidden className="size-4" />
      {t('button')}
    </Button>
  );
}

type CardProps = {
  spaceId: string;
  period: { from: string; to: string };
  /** Bumped by the header button: ask for this period, unless it's already here or on its way. */
  request: number;
  /** The analytics has a wallet filter on; insights always cover the whole space. */
  walletFiltered: boolean;
  onClose: () => void;
};

/**
 * «AI-інсайти» for the analytics period. Each request is billed to the user's key, so it runs only on
 * a click; a result stays for the session, and coming back to a period shows it again for free.
 */
export function AiInsightsCard({ spaceId, period, request, walletFiltered, onClose }: CardProps) {
  const t = useTranslations('ai.insights');
  const insights = useAiInsights(spaceId, period);
  const { refetch } = insights;
  const fetching = insights.fetchStatus === 'fetching';
  const hasData = insights.data !== undefined;

  // Not `cancelRefetch`: a second ask (StrictMode, a double click) joins the request on its way.
  const run = () => void refetch({ cancelRefetch: false });

  useEffect(() => {
    if (!hasData) void refetch({ cancelRefetch: false });
    // Only a new ask from the header; a period change alone never spends the user's money.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request]);

  let body;
  if (fetching) {
    body = <Thinking />;
  } else if (insights.isError) {
    body = <InsightsError spaceId={spaceId} error={insights.error} onRetry={run} />;
  } else if (insights.data) {
    body = <InsightsResult result={insights.data} onRefresh={run} />;
  } else {
    body = (
      <div className="flex flex-col items-start gap-3">
        <p className="text-body text-muted-foreground">{t('idle')}</p>
        <Button size="s" onClick={run}>
          {t('analyze')}
        </Button>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="ai-insights-title"
      className="flex flex-col gap-4 rounded-card border border-border bg-card p-4 shadow-card md:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="ai-insights-title" className="flex items-center gap-2 text-h2">
          <Sparkles aria-hidden className="size-5 text-primary" />
          {t('title')}
        </h2>
        <button
          type="button"
          aria-label={t('close')}
          onClick={onClose}
          className="flex size-8 items-center justify-center rounded-control text-muted-foreground outline-none hover:bg-primary/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          <X aria-hidden className="size-4" />
        </button>
      </div>
      <div aria-live="polite">{body}</div>
      <p className="text-caption text-muted-foreground">
        {t('privacy')}
        {walletFiltered ? ` ${t('wholeSpace')}` : null}
      </p>
    </section>
  );
}

function Thinking() {
  const t = useTranslations('ai.insights');
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), SLOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div role="status" aria-busy="true" className="flex items-center gap-3">
      <BrandMark size={32} motion="loop" />
      <div className="flex flex-col">
        <span className="text-body">{t('loading')}</span>
        {slow ? <span className="text-caption text-muted-foreground">{t('slow')}</span> : null}
      </div>
    </div>
  );
}

function InsightsResult({ result, onRefresh }: { result: AiCompletion; onRefresh: () => void }) {
  const t = useTranslations('ai.insights');
  const locale = useLocale();
  const text = parseInsightsText(result.text);
  const meta = [
    result.model,
    result.costUsd === null
      ? null
      : Number(result.costUsd) === 0
        ? t('free')
        : formatUsd(result.costUsd, locale),
    formatDuration(result.durationMs, locale),
  ].filter(Boolean);

  return (
    <div className="flex flex-col gap-3">
      {text.kind === 'list' ? (
        <ul className="flex list-disc flex-col gap-2 pl-5 text-body marker:text-primary">
          {text.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col gap-2 text-body">
          {text.items.map((item, i) => (
            <p key={i}>{item}</p>
          ))}
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-caption text-muted-foreground">{meta.join(' · ')}</span>
        <Button variant="ghost" size="s" onClick={onRefresh}>
          {t('refresh')}
        </Button>
      </div>
    </div>
  );
}

function InsightsError({
  spaceId,
  error,
  onRetry,
}: {
  spaceId: string;
  error: unknown;
  onRetry: () => void;
}) {
  const t = useTranslations('ai.insights');
  const te = useTranslations('errors');
  const keyLink = `/s/${spaceId}/profile#ai-title`;

  if (isNoProviderError(error)) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-body">{t('noProvider')}</p>
        <Button asChild size="s">
          <Link href={keyLink}>{t('addKey')}</Link>
        </Button>
      </div>
    );
  }
  const code = getErrorCode(error);
  return (
    <div className="flex flex-col items-start gap-3">
      <p role="alert" className="text-body text-destructive">
        {te(code)}
      </p>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" size="s" onClick={onRetry}>
          {t('retry')}
        </Button>
        {code === 'AI_INVALID_API_KEY' || code === 'AI_MODEL_NOT_FOUND' ? (
          <Button asChild variant="ghost" size="s">
            <Link href={keyLink}>
              {code === 'AI_INVALID_API_KEY' ? t('replaceKey') : t('chooseModel')}
            </Link>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
