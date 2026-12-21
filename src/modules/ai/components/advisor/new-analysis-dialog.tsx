'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { Dialog, DialogContent } from '@/shared/ui/dialog';
import { monthPeriod, periodTitle, type AdvisorPeriod, type PeriodChoice } from '../../lib/advisor';

/** Pick a month to analyse. Any other period comes from «Аналітика» (its button opens this page). */
export function NewAnalysisDialog({
  onStart,
  onClose,
}: {
  onStart: (period: AdvisorPeriod) => void;
  onClose: () => void;
}) {
  const t = useTranslations('ai.advisor');
  const tc = useTranslations('common');
  const locale = useLocale();
  const [now] = useState(() => new Date());
  const [choice, setChoice] = useState<PeriodChoice>('thisMonth');
  const periods: Record<PeriodChoice, AdvisorPeriod> = {
    thisMonth: monthPeriod(now, 0),
    lastMonth: monthPeriod(now, -1),
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent title={t('newAnalysis')} closeLabel={tc('close')}>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            onStart(periods[choice]);
          }}
        >
          <p className="text-body text-muted-foreground">{t('newText')}</p>
          <fieldset className="flex flex-col gap-2">
            <legend className="sr-only">{t('newAnalysis')}</legend>
            {(Object.keys(periods) as PeriodChoice[]).map((key) => (
              <label
                key={key}
                className={cn(
                  'flex cursor-pointer items-center justify-between gap-3 rounded-control border px-4 py-3 has-focus-visible:ring-2 has-focus-visible:ring-ring/50',
                  choice === key ? 'border-primary bg-primary/10' : 'border-border',
                )}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="period"
                    value={key}
                    checked={choice === key}
                    onChange={() => setChoice(key)}
                    className="accent-primary"
                  />
                  <span className="text-body font-medium">{t(key)}</span>
                </span>
                <span className="text-caption text-muted-foreground">
                  {periodTitle(periods[key], locale)}
                </span>
              </label>
            ))}
          </fieldset>
          <Button type="submit">{t('analyze')}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
