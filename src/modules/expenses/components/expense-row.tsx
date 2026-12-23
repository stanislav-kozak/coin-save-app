import { ArrowLeftRight, Scale } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { formatMoney } from '@/shared/lib/money';
import { cn } from '@/shared/lib/utils';
import { EntityIcon } from '@/shared/ui/entity-icon';

type Props = {
  expense: {
    id: string;
    type: 'EXPENSE' | 'INCOME' | 'TRANSFER' | 'ADJUSTMENT';
    /** Signed for an ADJUSTMENT (negative lowered the balance), positive otherwise. */
    amount: string;
    walletCurrency: string;
    /** Transfers: the received amount, in the target wallet's currency. */
    toAmount?: string | null;
    toWalletCurrency?: string | null;
    note?: string | null;
    occurredAt: string;
  };
  category?: { id: string; name: string; icon?: string | null; color?: string | null };
  /** The wallet's name (analytics list, Figma 16:505): a column on desktop, a caption on phones. */
  wallet?: string;
  /** Transfers: the two wallets' names, shown as «from → to». */
  transfer?: { from: string; to: string };
  /** Makes the row a button that opens the record for editing. */
  onOpen?: () => void;
  /** Just arrived: slides in (motion allowed only). */
  isNew?: boolean;
};

/**
 * Figma 8:161. Amount in the wallet's currency; incomes in green with "+". A transfer is neutral (no
 * sign): «from → to», with the received amount when the currencies differ. A balance adjustment is
 * neutral too, with its own sign and no category.
 */
export function ExpenseRow({ expense, category, wallet, transfer, onOpen, isNew }: Props) {
  const te = useTranslations('expenses.edit');
  const t = useTranslations('categories');
  const tt = useTranslations('transfers');
  const ta = useTranslations('adjustments');
  const locale = useLocale();
  const isIncome = expense.type === 'INCOME';
  const isTransfer = expense.type === 'TRANSFER';
  const isAdjustment = expense.type === 'ADJUSTMENT';
  const signed = isIncome || isTransfer || isAdjustment ? expense.amount : `-${expense.amount}`;
  const received =
    isTransfer &&
    expense.toAmount &&
    expense.toWalletCurrency &&
    expense.toWalletCurrency !== expense.walletCurrency
      ? tt('received', {
          amount: formatMoney(expense.toAmount, expense.toWalletCurrency, locale),
        })
      : null;
  const caption = [received, expense.note].filter(Boolean).join(' · ');
  const content = (
    <>
      {isTransfer || isAdjustment ? (
        <span
          aria-hidden
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground"
        >
          {isTransfer ? <ArrowLeftRight className="size-4" /> : <Scale className="size-4" />}
        </span>
      ) : (
        <EntityIcon
          id={category?.id ?? expense.id}
          color={category?.color}
          icon={category?.icon}
          size="s"
        />
      )}
      <span className="block min-w-0 flex-1">
        <span className="block truncate text-body font-medium">
          {isTransfer && transfer
            ? tt('row', transfer)
            : isAdjustment
              ? ta('row')
              : (category?.name ?? (isIncome ? t('income') : t('uncategorized')))}
        </span>
        {caption || wallet ? (
          <span className="block truncate text-caption text-muted-foreground">
            {caption}
            {wallet ? (
              <span className="md:hidden">
                {caption ? ' · ' : ''}
                {wallet}
              </span>
            ) : null}
          </span>
        ) : null}
      </span>
      {wallet ? (
        <span className="hidden w-40 truncate text-caption text-muted-foreground md:block">
          {wallet}
        </span>
      ) : null}
      <span className={cn('block shrink-0 text-right', wallet && 'md:w-36')}>
        <span
          className={cn(
            'block text-body font-semibold tabular-nums',
            isIncome ? 'text-success' : 'text-foreground',
          )}
        >
          {formatMoney(signed, expense.walletCurrency, locale, {
            sign: isTransfer ? 'auto' : 'always',
          })}
        </span>
        <span className="block text-caption text-muted-foreground">
          {new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(
            new Date(expense.occurredAt),
          )}
        </span>
      </span>
    </>
  );
  return (
    <li className={isNew ? 'motion-safe:animate-row-in' : undefined}>
      {onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          className="flex w-full items-center gap-3 rounded-control py-2 text-left outline-none hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          <span className="sr-only">{te('open')}</span>
          {content}
        </button>
      ) : (
        <div className="flex items-center gap-3 py-2">{content}</div>
      )}
    </li>
  );
}
