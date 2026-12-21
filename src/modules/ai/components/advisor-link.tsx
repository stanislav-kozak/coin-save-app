'use client';

import { Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/shared/i18n/navigation';
import { Button } from '@/shared/ui/button';

/** «AI-порадник» in the analytics header: opens a new analysis of the period on screen. */
export function AdvisorLink({
  spaceId,
  period,
  disabled,
}: {
  spaceId: string;
  period: { from: string; to: string };
  disabled?: boolean;
}) {
  const t = useTranslations('ai.advisor');
  const content = (
    <>
      <Sparkles aria-hidden className="size-4" />
      {t('open')}
    </>
  );
  if (disabled) {
    return (
      <Button variant="secondary" disabled>
        {content}
      </Button>
    );
  }
  const q = new URLSearchParams({ from: period.from, to: period.to });
  return (
    <Button asChild variant="secondary">
      <Link href={`/s/${spaceId}/advisor?${q.toString()}`}>{content}</Link>
    </Button>
  );
}
