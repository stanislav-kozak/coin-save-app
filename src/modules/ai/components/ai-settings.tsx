'use client';

import { useTranslations } from 'next-intl';
import { getErrorCode } from '@/shared/lib/api-error';
import { LoadingRegion, Skeleton } from '@/shared/ui/skeleton';
import { useAiProviders } from '../api/ai-queries';
import { isKeyProvider, type AiKeyProvider, type AiProviderStatus } from '../lib/providers';
import { AiProviderRow } from './ai-provider-row';

/**
 * The body of the profile's «AI» card (the card itself is the settings module's): the user's own keys
 * (BYOK — requests are billed to them) and the server's free local model, when it runs one.
 */
export function AiSettings() {
  const t = useTranslations('ai.settings');
  const tc = useTranslations('common');
  const te = useTranslations('errors');
  const providers = useAiProviders();

  let body;
  if (providers.data) {
    const local = providers.data.find((p) => p.provider === 'OLLAMA');
    body = (
      <>
        <div className="flex flex-col gap-4">
          {providers.data
            .filter((p): p is AiProviderStatus & { provider: AiKeyProvider } =>
              isKeyProvider(p.provider),
            )
            .map((status) => (
              <AiProviderRow key={status.provider} status={status} />
            ))}
        </div>
        {local ? (
          <div className="flex flex-col gap-0.5 border-t border-border pt-4">
            <span className="text-body font-medium">{t('local.title')}</span>
            <span className="text-caption text-muted-foreground">
              {local.available ? t('local.available') : t('local.unavailable')}
            </span>
          </div>
        ) : null}
      </>
    );
  } else if (providers.isError) {
    body = (
      <p role="alert" className="text-caption text-destructive">
        {te(getErrorCode(providers.error))}
      </p>
    );
  } else {
    body = (
      <LoadingRegion label={tc('loading')} className="flex flex-col gap-3">
        {Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} className="h-10" />
        ))}
      </LoadingRegion>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-1 text-body text-muted-foreground">
        <p>{t('intro')}</p>
        <p className="text-caption">{t('privacy')}</p>
      </div>
      {body}
    </>
  );
}
