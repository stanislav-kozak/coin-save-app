'use client';

import { useLocale, useTranslations } from 'next-intl';
import { formatMoney } from '@/shared/lib/money';
import { ConfirmDialog } from '@/shared/ui/confirm-dialog';
import { notify } from '@/shared/ui/toaster';
import { useDeleteExpense } from '../api/expenses-mutations';

export type ViewableAdjustment = {
  id: string;
  /** Signed: negative lowered the balance. */
  amount: string;
  walletCurrency: string;
  note: string | null;
  occurredAt: string;
};

/**
 * A balance adjustment opened from a list: what it changed, and delete (the API refuses edits,
 * EXPENSE_IS_ADJUSTMENT). Deleting undoes it, so the wallet balance goes back.
 */
export function AdjustmentDialog({
  spaceId,
  adjustment,
  wallet,
  onClose,
}: {
  spaceId: string;
  adjustment: ViewableAdjustment;
  wallet: string;
  onClose: () => void;
}) {
  const t = useTranslations('adjustments');
  const tt = useTranslations('toasts');
  const locale = useLocale();
  const remove = useDeleteExpense(spaceId);
  const details = t('details', {
    amount: formatMoney(adjustment.amount, adjustment.walletCurrency, locale, { sign: 'always' }),
    wallet,
    date: new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(
      new Date(adjustment.occurredAt),
    ),
  });
  return (
    <ConfirmDialog
      title={t('title')}
      text={details}
      confirmLabel={t('delete')}
      tone="danger"
      onConfirm={async () => {
        await remove.mutateAsync(adjustment.id);
        notify(tt('deleted'));
      }}
      onClose={onClose}
    >
      {adjustment.note ? (
        <p className="text-body text-muted-foreground">{adjustment.note}</p>
      ) : null}
      <p className="text-caption text-muted-foreground">{t('explain')}</p>
    </ConfirmDialog>
  );
}
