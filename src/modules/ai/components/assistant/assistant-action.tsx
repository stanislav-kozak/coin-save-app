'use client';

import { Check } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useId } from 'react';
import { getErrorCode } from '@/shared/lib/api-error';
import { formatMoney } from '@/shared/lib/money';
import { dayKey } from '@/shared/lib/periods';
import { Button } from '@/shared/ui/button';
import { useConfirmAssistantAction } from '../../api/assistant-queries';
import { isProposal, type AssistantAction } from '../../lib/assistant';

const WHOLE = /^-?\d+(?:\.0+)?$/;

/** «2026-12-23» → «23 груд.» (a calendar date: no time zone shift). */
const dayOf = (key: string, locale: string) => {
  const [y, m, d] = key.slice(0, 10).split('-').map(Number);
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' }).format(
    new Date(y!, m! - 1, d!),
  );
};

/** The parts that are there, «a · b», or null when none is. */
const joined = (parts: (string | null | undefined)[]) => parts.filter(Boolean).join(' · ') || null;

/** The action in one line, and a second line with details when there are any. */
export function useAssistantActionText(action: AssistantAction): {
  label: string;
  details: string | null;
} {
  const t = useTranslations('ai.assistant.action');
  const locale = useLocale();
  const money = (amount: string | null, sign = false) =>
    amount === null
      ? '—'
      : formatMoney(amount, action.currency ?? 'UAH', locale, {
          whole: WHOLE.test(amount),
          sign: sign ? 'always' : 'auto',
        });
  const name = action.name ?? '';
  const wallet = action.walletName ?? '';
  const category = action.categoryName ?? '';
  switch (action.type) {
    case 'CREATE_CATEGORY':
      return {
        label: action.amount
          ? t('createCategoryLimit', { name, amount: money(action.amount) })
          : t('createCategory', { name }),
        details: null,
      };
    case 'SET_LIMIT':
      return {
        label:
          action.amount === null
            ? t('removeLimit', { category })
            : action.previousAmount
              ? t('setLimit', {
                  category,
                  previous: money(action.previousAmount),
                  amount: money(action.amount),
                })
              : t('setLimitNew', { category, amount: money(action.amount) }),
        details: null,
      };
    case 'CREATE_WALLET':
      return { label: t('createWallet', { name, amount: money(action.amount) }), details: null };
    case 'CREATE_RECURRING': {
      const income = action.transactionType === 'INCOME';
      const amount = income ? money(action.amount, true) : money(action.amount);
      return {
        label: t('createRecurring', { name, amount, day: action.dayOfMonth ?? '' }),
        details: action.date
          ? t('recurringFrom', { date: dayOf(action.date, locale), wallet })
          : wallet || null,
      };
    }
    case 'SET_BALANCE':
      return {
        label: t('setBalance', {
          wallet,
          previous: money(action.previousAmount),
          amount: money(action.amount),
        }),
        details: null,
      };
    case 'ADD_INCOME':
      return {
        label: t('addIncome', { wallet, amount: money(action.amount, true) }),
        details: joined([category, action.note, action.date ? dayOf(action.date, locale) : null]),
      };
    case 'ADD_EXPENSE': {
      const amount = money(action.amount);
      // A typed expense is today's: its date only matters when it's another day (a receipt's).
      const otherDay = action.date && action.date.slice(0, 10) !== dayKey(new Date());
      return {
        label: category
          ? t('addExpense', { amount, category, wallet })
          : t('addExpenseNoCategory', { amount, wallet }),
        details: joined([action.note, otherDay ? dayOf(action.date!, locale) : null]),
      };
    }
    case 'ARCHIVE_CATEGORY':
      return { label: t('archiveCategory', { category }), details: null };
    case 'UNARCHIVE_CATEGORY':
      return { label: t('unarchiveCategory', { category }), details: null };
    case 'DELETE_CATEGORY': {
      const transactions = action.transactionCount ?? 0;
      const recurring = action.recurringCount ?? 0;
      return {
        label: t('deleteCategory', { category }),
        details:
          transactions + recurring > 0
            ? t('deleteCategoryLeft', { transactions, recurring })
            : t('deleteCategoryEmpty'),
      };
    }
    case 'RENAME_SPACE':
      return {
        label: t('renameSpace', { previous: action.previousValue ?? '—', name }),
        details: null,
      };
    case 'SET_SPACE_CURRENCY':
      return {
        label: t('setSpaceCurrency', {
          previous: action.previousValue ?? '—',
          currency: action.currency ?? '—',
        }),
        details: action.transactionCount
          ? t('setSpaceCurrencyCount', { count: action.transactionCount })
          : null,
      };
    default:
      // The advisor's types never come here; an unknown new one shows its name rather than nothing.
      return { label: name || action.type, details: null };
  }
}

type Props = {
  action: AssistantAction;
  spaceId: string;
  conversationId: string;
  /** The answer is still streaming or being saved: a proposal can't be confirmed yet. */
  pending?: boolean;
};

/**
 * What the assistant did (a ✓ line) or proposes (a card the user confirms: balances, income,
 * deleting a category and the space's currency are never changed without them).
 */
export function AssistantActionItem({ action, spaceId, conversationId, pending = false }: Props) {
  const t = useTranslations('ai.assistant.action');
  const te = useTranslations('errors');
  const confirm = useConfirmAssistantAction(spaceId, conversationId);
  const { label, details } = useAssistantActionText(action);
  const labelId = useId();
  const applied = action.status === 'APPLIED';
  const errorCode = confirm.error ? getErrorCode(confirm.error) : null;

  if (!isProposal(action)) {
    return (
      <li className="flex items-start gap-2 text-body">
        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
        <span className="flex min-w-0 flex-col">
          <span>
            <span className="sr-only">{t('done')}: </span>
            {label}
          </span>
          {details ? <span className="text-caption text-muted-foreground">{details}</span> : null}
        </span>
      </li>
    );
  }

  return (
    <li className="flex flex-col gap-2 rounded-control border border-border p-3">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span id={labelId} className="text-body font-medium">
            {label}
          </span>
          <span className="text-caption text-muted-foreground">
            {[details, applied ? null : t('proposal')].filter(Boolean).join(' · ')}
          </span>
        </div>
        {applied ? (
          <span className="flex items-center gap-1 text-caption font-medium text-success">
            <Check aria-hidden className="size-4" />
            {t('applied')}
          </span>
        ) : (
          <Button
            size="s"
            disabled={pending}
            loading={confirm.isPending}
            loadingText={t('confirming')}
            aria-describedby={labelId}
            onClick={() => confirm.mutate(action.id)}
          >
            {t('confirm')}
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

/** The actions under one answer. */
export function AssistantActions({
  actions,
  ...rest
}: Omit<Props, 'action'> & { actions: AssistantAction[] }) {
  if (actions.length === 0) return null;
  return (
    <ul className="flex flex-col gap-2">
      {actions.map((action) => (
        <AssistantActionItem key={action.id} action={action} {...rest} />
      ))}
    </ul>
  );
}
