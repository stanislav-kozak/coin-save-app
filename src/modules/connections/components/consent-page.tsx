'use client';

import { TriangleAlert } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { StatusPanel } from '@/modules/auth';
import { Link, useRouter } from '@/shared/i18n/navigation';
import { getErrorCode } from '@/shared/lib/api-error';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { useAnswerConsent, useConsentRequest, type ConsentRequest } from '../api/oauth-queries';
import { pendingConsent } from '../lib/pending-consent';

const statusOf = (e: unknown) =>
  typeof e === 'object' && e !== null && 'statusCode' in e ? e.statusCode : undefined;
const isGone = (e: unknown) => getErrorCode(e) === 'OAUTH_REQUEST_NOT_FOUND';

/** What the app may do with the space (the backend's single scope, `coinsave`). */
const ABILITIES = ['read', 'create', 'limits', 'balance', 'income'] as const;

/**
 * `/oauth/consent?request=…` (a public page): an app (Claude, Cursor…) asks to act in one space.
 * Signed out: keep the request and sign in, the landing brings the user back. The answer sends the
 * browser to the app's own callback (an external address, so a full navigation).
 */
export function ConsentPage({ requestId }: { requestId: string | null }) {
  const t = useTranslations('connections.consent');
  const te = useTranslations('errors');
  const router = useRouter();
  const request = useConsentRequest(requestId);
  const signedOut = request.isError && statusOf(request.error) === 401;

  useEffect(() => {
    if (!requestId) return;
    if (signedOut) {
      pendingConsent.set(requestId); // the landing resumes it after login/signup
      router.replace('/login');
    } else if (request.isSuccess || request.isError) {
      // Answered here (or gone): must not bring the user back on their next landing.
      pendingConsent.clear();
    }
  }, [requestId, signedOut, request.isSuccess, request.isError, router]);

  if (!requestId || (request.isError && isGone(request.error))) return <Expired />;
  if (request.isError && !signedOut) {
    return (
      <StatusPanel icon="error" title={t('failedTitle')}>
        <p role="alert" className="text-body text-muted-foreground">
          {te(getErrorCode(request.error))}
        </p>
        <Button className="mt-3 w-full" onClick={() => void request.refetch()}>
          {t('retry')}
        </Button>
      </StatusPanel>
    );
  }
  if (!request.data) return <StatusPanel icon="pending" title={t('loading')} />;
  return <ConsentForm request={request.data} />;
}

function Expired() {
  const t = useTranslations('connections.consent');
  return (
    <StatusPanel icon="error" title={t('expiredTitle')}>
      <p className="text-body text-muted-foreground">{t('expiredText')}</p>
      <Button asChild variant="secondary" className="mt-3 w-full">
        <Link href="/">{t('home')}</Link>
      </Button>
    </StatusPanel>
  );
}

function ConsentForm({ request }: { request: ConsentRequest }) {
  const t = useTranslations('connections.consent');
  const tr = useTranslations('spaces.roles');
  const te = useTranslations('errors');
  const answer = useAnswerConsent(request.id);
  const [spaceId, setSpaceId] = useState(request.spaces.length === 1 ? request.spaces[0].id : '');
  // Once answered, the browser is on its way to the app: the buttons never come back.
  const [leaving, setLeaving] = useState(false);
  const busy = answer.isPending || leaving;

  const send = (approve: boolean) => {
    if (busy) return;
    answer.mutate(approve ? { approve: true, spaceId } : { approve: false }, {
      onSuccess: (url) => {
        setLeaving(true);
        window.location.assign(url);
      },
    });
  };

  if (answer.isError && isGone(answer.error)) return <Expired />;
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        send(true);
      }}
      className="flex flex-col gap-6"
    >
      <header className="flex flex-col gap-2">
        <h1 className="text-h1">{t('title', { app: request.clientName })}</h1>
        <p className="text-body text-muted-foreground">
          {t.rich('host', {
            host: request.redirectHost,
            b: (chunks) => <strong className="font-semibold text-foreground">{chunks}</strong>,
          })}
        </p>
      </header>

      {request.isLocalhost ? (
        <p
          role="note"
          className="flex gap-3 rounded-control border border-warning/40 bg-warning/10 p-3 text-caption text-foreground"
        >
          <TriangleAlert aria-hidden className="size-4 shrink-0 text-warning" />
          {t('localhost')}
        </p>
      ) : null}

      <section aria-labelledby="consent-abilities" className="flex flex-col gap-2">
        <h2 id="consent-abilities" className="text-body font-medium">
          {t('abilitiesTitle')}
        </h2>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-body text-muted-foreground">
          {ABILITIES.map((key) => (
            <li key={key}>{t(`abilities.${key}`)}</li>
          ))}
        </ul>
      </section>

      {request.spaces.length === 0 ? (
        <div className="flex flex-col gap-3">
          <p className="text-body text-muted-foreground">{t('noSpaces')}</p>
          <Button asChild variant="secondary">
            <Link href="/onboarding">{t('createSpace')}</Link>
          </Button>
        </div>
      ) : (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-body font-medium">{t('space')}</legend>
          {request.spaces.map((space) => (
            <label
              key={space.id}
              className={cn(
                'flex cursor-pointer items-center justify-between gap-3 rounded-control border px-4 py-3 has-focus-visible:ring-2 has-focus-visible:ring-ring/50',
                spaceId === space.id ? 'border-primary bg-primary/10' : 'border-border',
              )}
            >
              <span className="flex min-w-0 items-center gap-3">
                <input
                  type="radio"
                  name="space"
                  value={space.id}
                  checked={spaceId === space.id}
                  onChange={() => setSpaceId(space.id)}
                  disabled={busy}
                  className="accent-primary"
                />
                <span className="truncate text-body font-medium">{space.name}</span>
              </span>
              <span className="shrink-0 text-caption text-muted-foreground">{tr(space.role)}</span>
            </label>
          ))}
        </fieldset>
      )}

      {answer.isError ? (
        <p role="alert" className="text-caption text-destructive">
          {te(getErrorCode(answer.error))}
        </p>
      ) : null}
      <div className="flex flex-col gap-2">
        <Button type="submit" disabled={busy || !spaceId}>
          {leaving && answer.variables?.approve ? t('returning') : t('allow')}
        </Button>
        <Button type="button" variant="secondary" disabled={busy} onClick={() => send(false)}>
          {t('deny')}
        </Button>
      </div>
      <p className="text-caption text-muted-foreground">{t('revokeHint')}</p>
    </form>
  );
}
