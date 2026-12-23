'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import { ConfirmDialog } from '@/shared/ui/confirm-dialog';
import { SectionError } from '@/shared/ui/section-error';
import { LoadingRegion, Skeleton } from '@/shared/ui/skeleton';
import { notify } from '@/shared/ui/toaster';
import { useGrants, useRevokeGrant, type Grant } from '../api/oauth-queries';
import { ConnectHelp } from './connect-help';

const hostOf = (uri: string | null) => {
  if (!uri) return null;
  try {
    return new URL(uri).host;
  } catch {
    return null;
  }
};

/**
 * The body of the profile's «Підключені застосунки» card: apps the user let act in a space (via
 * `/oauth/consent`), each disconnectable; and how to connect Claude.
 */
export function ConnectedApps() {
  const t = useTranslations('connections.apps');
  const th = useTranslations('connections.help');
  const tc = useTranslations('common');
  const tt = useTranslations('toasts');
  const locale = useLocale();
  const grants = useGrants();
  const revoke = useRevokeGrant();
  const [revoking, setRevoking] = useState<Grant | null>(null);
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' });

  if (grants.isError && !grants.isFetching) {
    return <SectionError error={grants.error} onRetry={() => void grants.refetch()} />;
  }
  if (!grants.data) {
    return (
      <LoadingRegion label={tc('loading')} className="flex flex-col gap-3">
        <Skeleton className="h-12" />
      </LoadingRegion>
    );
  }

  return (
    <>
      {grants.data.length === 0 ? (
        <>
          <p className="text-body text-muted-foreground">{t('empty')}</p>
          <ConnectHelp />
        </>
      ) : (
        <>
          <ul className="flex flex-col divide-y divide-border">
            {grants.data.map((grant) => {
              const host = hostOf(grant.clientUri);
              return (
                <li key={grant.id} className="flex items-center gap-3 py-3 first:pt-0">
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="truncate text-body font-medium">
                      {grant.clientName}
                      {host ? (
                        <span className="font-normal text-muted-foreground"> · {host}</span>
                      ) : null}
                    </span>
                    <span className="text-caption text-muted-foreground">
                      {t('space', { space: grant.spaceName })}
                    </span>
                    <span className="text-caption text-muted-foreground">
                      {t('since', { date: date.format(new Date(grant.createdAt)) })}
                      {' · '}
                      {grant.lastUsedAt
                        ? t('lastUsed', { date: date.format(new Date(grant.lastUsedAt)) })
                        : t('neverUsed')}
                    </span>
                  </div>
                  <Button
                    variant="secondary"
                    size="s"
                    aria-label={t('disconnectApp', { app: grant.clientName })}
                    onClick={() => setRevoking(grant)}
                  >
                    {t('disconnect')}
                  </Button>
                </li>
              );
            })}
          </ul>
          <details className="group border-t border-border pt-4">
            <summary className="cursor-pointer text-body font-medium text-primary">
              {th('title')}
            </summary>
            <div className="pt-4">
              <ConnectHelp />
            </div>
          </details>
        </>
      )}
      {revoking ? (
        <ConfirmDialog
          title={t('confirmTitle')}
          text={t('confirmText', { app: revoking.clientName, space: revoking.spaceName })}
          confirmLabel={t('disconnect')}
          tone="danger"
          onConfirm={async () => {
            await revoke.mutateAsync(revoking.id);
            notify(tt('appDisconnected'));
          }}
          onClose={() => setRevoking(null)}
        />
      ) : null}
    </>
  );
}
