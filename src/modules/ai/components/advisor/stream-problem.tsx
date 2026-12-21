'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/shared/i18n/navigation';
import { getErrorCode } from '@/shared/lib/api-error';
import { Button } from '@/shared/ui/button';
import { isNoProviderError } from '../../api/ai-queries';
import type { StreamState } from '../../api/advisor-stream';

/** A stopped or failed answer (nothing was saved), with what the user can do next. */
export function StreamProblem({
  spaceId,
  state,
  onRetry,
}: {
  spaceId: string;
  state: StreamState;
  onRetry: () => void;
}) {
  const t = useTranslations('ai.advisor');
  const te = useTranslations('errors');
  const keyLink = `/s/${spaceId}/profile#ai-title`;

  if (state.phase === 'aborted') {
    return (
      <li className="flex flex-wrap items-center gap-3">
        <p className="text-caption text-muted-foreground">{t('stopped')}</p>
        <Button variant="ghost" size="s" onClick={onRetry}>
          {t('retry')}
        </Button>
      </li>
    );
  }
  if (isNoProviderError(state.error)) {
    return (
      <li className="flex flex-col items-start gap-3">
        <p className="text-body">{t('noProvider')}</p>
        <Button asChild size="s">
          <Link href={keyLink}>{t('addKey')}</Link>
        </Button>
      </li>
    );
  }
  const code = getErrorCode(state.error);
  return (
    <li className="flex flex-col items-start gap-3">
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
    </li>
  );
}
