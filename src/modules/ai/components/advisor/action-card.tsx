'use client';

import { Check } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useId } from 'react';
import { getErrorCode } from '@/shared/lib/api-error';
import { formatMoney } from '@/shared/lib/money';
import { Button } from '@/shared/ui/button';
import { useApplyAction } from '../../api/advisor-queries';
import type { AiAction } from '../../lib/advisor';

const WHOLE = /^-?\d+(?:\.0+)?$/;

/** «Ліміт «Їжа»: 9 000 ₴ (було 10 000 ₴)» / «Розділити «Їжа» → Продукти 7 000 ₴, Кафе». */
function useActionLabel(action: AiAction): string {
  const t = useTranslations('ai.advisor.action');
  const locale = useLocale();
  const money = (amount: string) =>
    formatMoney(amount, action.currency, locale, { whole: WHOLE.test(amount) });
  if (action.type === 'SPLIT_CATEGORY') {
    const parts = action.categories
      .map((p) => (p.monthlyLimit ? `${p.name} ${money(p.monthlyLimit)}` : p.name))
      .join(', ');
    return t('split', { category: action.categoryName, parts });
  }
  const limit = action.monthlyLimit ? money(action.monthlyLimit) : '—';
  return action.previousLimit
    ? t('setLimit', { category: action.categoryName, limit, previous: money(action.previousLimit) })
    : t('setLimitNew', { category: action.categoryName, limit });
}

type Props = {
  action: AiAction;
  spaceId: string;
  conversationId: string;
  /** The answer is still streaming or being saved: the action can't be applied yet. */
  pending?: boolean;
};

/** One proposed change under an advisor answer, applied with one click (the card says exactly what). */
export function ActionCard({ action, spaceId, conversationId, pending = false }: Props) {
  const t = useTranslations('ai.advisor.action');
  const te = useTranslations('errors');
  const apply = useApplyAction(spaceId, conversationId);
  const label = useActionLabel(action);
  const labelId = useId();
  const applied = action.status === 'APPLIED';
  const deleted = action.categoryId === null && !applied;
  const errorCode = apply.error ? getErrorCode(apply.error) : null;

  return (
    <li className="flex flex-col gap-2 rounded-control border border-border p-3">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span id={labelId} className="text-body font-medium">
            {label}
          </span>
          <span className="text-caption text-muted-foreground">{action.reason}</span>
        </div>
        {applied ? (
          <span className="flex items-center gap-1 text-caption font-medium text-success">
            <Check aria-hidden className="size-4" />
            {t('applied')}
          </span>
        ) : deleted ? (
          <span className="text-caption text-muted-foreground">{t('categoryDeleted')}</span>
        ) : (
          <Button
            size="s"
            disabled={pending}
            loading={apply.isPending}
            loadingText={t('applying')}
            // Several cards each have «Застосувати»: say which change it applies.
            aria-describedby={labelId}
            onClick={() => apply.mutate(action.id)}
          >
            {t('apply')}
          </Button>
        )}
      </div>
      {errorCode && errorCode !== 'AI_ACTION_ALREADY_APPLIED' && !applied ? (
        <p role="alert" className="text-caption text-destructive">
          {te(errorCode)}
        </p>
      ) : null}
    </li>
  );
}
