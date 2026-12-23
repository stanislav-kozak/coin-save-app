'use client';

import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { StatusPanel } from '@/modules/auth';
import { pendingConsent } from '@/modules/connections';
import { useRouter } from '@/shared/i18n/navigation';
import { getErrorCode } from '@/shared/lib/api-error';
import { Button } from '@/shared/ui/button';
import { BrandLoader } from '@/shared/ui/brand-loader';
import { useSpaces } from '../api/spaces-queries';
import { lastSpace, pickLandingSpace } from '../lib/last-space';
import { pendingInvitation } from '../lib/pending-invitation';

/**
 * `/[locale]`: opens the last (or first) space, or onboarding when there is none. With `section`
 * (e.g. an email's `/recurring` link, which can't know the space) it opens that page of the space.
 * Its authenticated request also catches a dead session (→ refresh fails → login).
 */
export function SpaceRedirect({ section }: { section?: 'recurring' } = {}) {
  const t = useTranslations('spaces');
  const te = useTranslations('errors');
  const tc = useTranslations('common');
  const router = useRouter();
  const spaces = useSpaces();

  useEffect(() => {
    // Act on a fresh list only: a stale cache could point back at a space the user just lost.
    if (!spaces.data || spaces.isFetching) return;
    // An invitation opened before signing in finishes first (it adds the space to land on). Only
    // now that the session is confirmed — otherwise a dead session would bounce login ↔ accept.
    // An app's connection request opened before signing in goes back to its consent page.
    const consent = pendingConsent.get();
    if (consent) {
      router.replace(`/oauth/consent?request=${encodeURIComponent(consent)}`);
      return;
    }
    const invitation = pendingInvitation.get();
    if (invitation) {
      router.replace(`/invitations/accept?token=${encodeURIComponent(invitation)}`);
      return;
    }
    const id = pickLandingSpace(spaces.data, lastSpace.get());
    router.replace(id ? `/s/${id}${section ? `/${section}` : ''}` : '/onboarding');
  }, [spaces.data, spaces.isFetching, router, section]);

  if (spaces.isError && !spaces.isFetching) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-background px-4">
        <div className="w-full max-w-100">
          <StatusPanel icon="error" title={te('UNKNOWN_ERROR')}>
            <p role="alert" className="text-body text-muted-foreground">
              {te(getErrorCode(spaces.error))}
            </p>
            <Button className="mt-3 w-full" onClick={() => void spaces.refetch()}>
              {t('retry')}
            </Button>
          </StatusPanel>
        </div>
      </main>
    );
  }
  // Landing takes a request and a redirect: the brand loader rather than a blank page.
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <BrandLoader label={tc('loading')} />
    </div>
  );
}
