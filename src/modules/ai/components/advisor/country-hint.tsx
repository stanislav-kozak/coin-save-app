'use client';

import { MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useSpace, useSpaces } from '@/modules/spaces';
import { Link } from '@/shared/i18n/navigation';

/** No country on the space: advice can't account for local prices. Only the owner can set it. */
export function CountryHint({ spaceId }: { spaceId: string }) {
  const t = useTranslations('ai.advisor');
  const space = useSpace(spaceId);
  const spaces = useSpaces();
  if (!space.data || space.data.country) return null;
  const owner = spaces.data?.find((s) => s.id === spaceId)?.role === 'OWNER';
  return (
    <p className="flex items-start gap-2 text-caption text-muted-foreground">
      <MapPin aria-hidden className="mt-0.5 size-4 shrink-0" />
      <span>
        {t('countryHint')}{' '}
        {owner ? (
          <Link
            href={`/s/${spaceId}/settings#space`}
            className="text-primary underline-offset-2 hover:underline"
          >
            {t('countryLink')}
          </Link>
        ) : null}
      </span>
    </p>
  );
}
