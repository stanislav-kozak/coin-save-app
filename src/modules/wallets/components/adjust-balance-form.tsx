'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import type { z } from 'zod';
import { getErrorCode } from '@/shared/lib/api-error';
import { formatMoney, subtractMoney } from '@/shared/lib/money';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { FormField } from '@/shared/ui/form-field';
import { Input } from '@/shared/ui/input';
import { notify } from '@/shared/ui/toaster';
import { useAdjustBalance } from '../api/wallets-queries';
import { adjustBalanceSchema, type AdjustBalanceValues } from '../schemas';

type ValidationKey = 'targetRequired' | 'amountInvalid' | 'amountTooLarge' | 'noteTooLong';
type Props = {
  spaceId: string;
  wallet: { id: string; balance: string; currency: string };
  onCancel: () => void;
  onDone: () => void;
};

/** The typed value as a decimal string, or null while it isn't one yet. */
function parsed(value: string): string | null {
  const result = adjustBalanceSchema.shape.targetBalance.safeParse(value);
  return result.success ? String(result.data) : null;
}

/**
 * «Встановити баланс»: the user types what the wallet really holds; the server records the
 * difference as one ADJUSTMENT dated now (past periods keep their balances).
 */
export function AdjustBalanceForm({ spaceId, wallet, onCancel, onDone }: Props) {
  const t = useTranslations('adjustments');
  const tt = useTranslations('toasts');
  const te = useTranslations('errors');
  const locale = useLocale();
  const adjust = useAdjustBalance(spaceId);
  const [error, setError] = useState<unknown>(null);
  const { register, handleSubmit, formState, control } = useForm<
    z.input<typeof adjustBalanceSchema>,
    unknown,
    AdjustBalanceValues
  >({
    resolver: zodResolver(adjustBalanceSchema),
    defaultValues: { targetBalance: wallet.balance, note: '' },
  });
  const errors = formState.errors;
  const vm = (key?: string) => (key ? t(`validation.${key as ValidationKey}`) : undefined);
  const target = parsed(useWatch({ control, name: 'targetBalance' }));
  const difference = target === null ? null : subtractMoney(target, wallet.balance);
  const same = difference !== null && !/[1-9]/.test(difference);

  const save = async (values: AdjustBalanceValues) => {
    setError(null);
    try {
      await adjust.mutateAsync({ id: wallet.id, body: values });
      notify(tt('balanceSet'));
      onDone();
    } catch (e) {
      setError(e);
    }
  };

  return (
    <form noValidate onSubmit={(e) => void handleSubmit(save)(e)} className="flex flex-col gap-4">
      <p className="text-body text-foreground">
        {t('current', { balance: formatMoney(wallet.balance, wallet.currency, locale) })}
      </p>
      <FormField
        id="wallet-adjust-target"
        label={t('target')}
        error={vm(errors.targetBalance?.message)}
      >
        <div className="flex items-center gap-2">
          <Input
            id="wallet-adjust-target"
            inputMode="decimal"
            autoComplete="off"
            aria-invalid={!!errors.targetBalance}
            aria-describedby={
              errors.targetBalance ? 'wallet-adjust-target-error' : 'wallet-adjust-difference'
            }
            {...register('targetBalance')}
          />
          <Badge tone="neutral">{wallet.currency}</Badge>
        </div>
      </FormField>
      {difference !== null ? (
        <p
          id="wallet-adjust-difference"
          aria-live="polite"
          className="-mt-2 text-caption text-muted-foreground"
        >
          {same
            ? t('same')
            : t('difference', {
                amount: formatMoney(difference, wallet.currency, locale, { sign: 'always' }),
              })}
        </p>
      ) : null}
      <FormField id="wallet-adjust-note" label={t('note')} error={vm(errors.note?.message)}>
        <Input
          id="wallet-adjust-note"
          autoComplete="off"
          aria-invalid={!!errors.note}
          aria-describedby={errors.note ? 'wallet-adjust-note-error' : undefined}
          {...register('note')}
        />
      </FormField>
      {error ? (
        <p role="alert" className="text-caption text-destructive">
          {te(getErrorCode(error))}
        </p>
      ) : null}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          {t('cancel')}
        </Button>
        <Button type="submit" disabled={adjust.isPending || same}>
          {t('submit')}
        </Button>
      </div>
    </form>
  );
}
