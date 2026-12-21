'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ExternalLink } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useState, type ComponentProps } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { getErrorCode } from '@/shared/lib/api-error';
import { Button } from '@/shared/ui/button';
import { ConfirmDialog } from '@/shared/ui/confirm-dialog';
import { FormField } from '@/shared/ui/form-field';
import { PasswordInput } from '@/shared/ui/password-input';
import { useDeleteAiKey, useSetAiKey, useSetAiModel, useTestAiProvider } from '../api/ai-queries';
import { formatDuration, formatUsd } from '../lib/format';
import {
  AI_KEY_CONSOLES,
  modelOptions,
  type AiKeyProvider,
  type AiModelOption,
  type AiProviderStatus,
} from '../lib/providers';

const SELECT =
  'h-10 w-full rounded-control border border-input bg-card px-3 text-field md:text-body text-foreground outline-none focus-visible:border-primary disabled:opacity-50';

type KeyStatus = AiProviderStatus & { provider: AiKeyProvider };

// The server's rules (SetAiProviderKeyDto): it trims the key, 8–512 chars, no spaces inside.
const keySchema = z.object({
  apiKey: z
    .string()
    .trim()
    .min(1, 'keyRequired')
    .min(8, 'keyTooShort')
    .max(512, 'keyTooLong')
    .regex(/^\S+$/, 'keySpaces'),
  model: z.string(),
});
type KeyInput = z.input<typeof keySchema>;
type KeyValues = z.output<typeof keySchema>;
type KeyError = 'keyRequired' | 'keyTooShort' | 'keyTooLong' | 'keySpaces';

/** One BYOK provider in the profile's «AI» card: add, check, replace or remove the user's own key. */
export function AiProviderRow({ status }: { status: KeyStatus }) {
  const t = useTranslations('ai.settings');
  const tp = useTranslations('ai.providers');
  const te = useTranslations('errors');
  const locale = useLocale();
  const { provider } = status;
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const setKey = useSetAiKey();
  const setModel = useSetAiModel();
  const test = useTestAiProvider();
  const deleteKey = useDeleteAiKey();
  const hasKey = status.keyHint !== null;
  const name = tp(provider);

  const check = () => test.mutate(provider);
  // The default goes as null: the key follows the provider's default when it changes.
  const modelValue = (id: string) =>
    status.models.find((m) => m.id === id)?.isDefault ? null : id;

  return (
    <div className="flex flex-col gap-3 border-t border-border pt-4 first:border-t-0 first:pt-0">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="text-body font-medium">{name}</span>
          {hasKey ? (
            <span className="text-caption text-muted-foreground">
              {t('keyHint', { hint: status.keyHint ?? '' })}
            </span>
          ) : (
            <a
              href={AI_KEY_CONSOLES[provider]}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 self-start text-caption text-primary hover:underline"
            >
              {t('whereToGet')}
              <ExternalLink aria-hidden className="size-3" />
            </a>
          )}
        </div>
      </div>

      {hasKey && !editing ? (
        <>
          <FormField id={`ai-model-${provider}`} label={t('modelLabel')}>
            <ModelSelect
              id={`ai-model-${provider}`}
              status={status}
              value={status.model}
              disabled={setModel.isPending || test.isPending}
              onChange={(e) => {
                const id = e.target.value;
                test.reset();
                // A changed model is checked at once, like a new key.
                setModel.mutate({ provider, model: modelValue(id) }, { onSuccess: check });
              }}
            />
          </FormField>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              size="s"
              loading={test.isPending}
              loadingText={t('testing')}
              onClick={check}
            >
              {t('test')}
            </Button>
            <Button variant="ghost" size="s" onClick={() => setEditing(true)}>
              {t('replace')}
            </Button>
            <Button variant="ghost" size="s" onClick={() => setDeleting(true)}>
              {t('delete')}
            </Button>
          </div>
        </>
      ) : (
        <KeyForm
          status={status}
          busy={setKey.isPending || test.isPending}
          onCancel={hasKey ? () => setEditing(false) : undefined}
          onSubmit={(values) => {
            test.reset();
            setKey.mutate(
              { provider, apiKey: values.apiKey, model: modelValue(values.model) },
              {
                onSuccess: () => {
                  setEditing(false);
                  // The server stores the key unchecked: check it right away.
                  check();
                },
              },
            );
          }}
        />
      )}

      {test.isSuccess ? (
        <p role="status" className="text-caption text-success">
          {t('working', { duration: formatDuration(test.data.durationMs, locale) })}
        </p>
      ) : null}
      {setModel.isError ? (
        <p role="alert" className="text-caption text-destructive">
          {te(getErrorCode(setModel.error))}
        </p>
      ) : null}
      {setKey.isError ? (
        <p role="alert" className="text-caption text-destructive">
          {te(getErrorCode(setKey.error))}
        </p>
      ) : null}
      {test.isError ? (
        <p role="alert" className="text-caption text-destructive">
          {te(getErrorCode(test.error))}
        </p>
      ) : null}

      {deleting ? (
        <ConfirmDialog
          title={t('deleteTitle', { provider: name })}
          text={t('deleteText')}
          confirmLabel={t('delete')}
          tone="danger"
          onConfirm={async () => {
            test.reset();
            await deleteKey.mutateAsync(provider);
          }}
          onClose={() => setDeleting(false)}
        />
      ) : null}
    </div>
  );
}

function KeyForm({
  status,
  busy,
  onCancel,
  onSubmit,
}: {
  status: KeyStatus;
  busy: boolean;
  onCancel?: () => void;
  onSubmit: (values: KeyValues) => void;
}) {
  const t = useTranslations('ai.settings');
  const tc = useTranslations('common');
  const { provider } = status;
  const { register, handleSubmit, formState } = useForm<KeyInput, unknown, KeyValues>({
    resolver: zodResolver(keySchema),
    defaultValues: { apiKey: '', model: status.model },
  });
  const keyError = formState.errors.apiKey?.message as KeyError | undefined;
  const keyId = `ai-key-${provider}`;
  const modelId = `ai-new-model-${provider}`;

  return (
    <form
      noValidate
      onSubmit={(e) => void handleSubmit(onSubmit)(e)}
      className="flex flex-col gap-3"
    >
      <FormField id={keyId} label={t('keyLabel')} error={keyError ? t(keyError) : undefined}>
        <PasswordInput
          id={keyId}
          autoComplete="off"
          spellCheck={false}
          aria-invalid={!!keyError}
          aria-describedby={keyError ? `${keyId}-error` : undefined}
          {...register('apiKey')}
        />
      </FormField>
      <FormField id={modelId} label={t('modelLabel')}>
        <ModelSelect id={modelId} status={status} {...register('model')} />
      </FormField>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="submit" size="s" loading={busy} loadingText={t('saving')}>
          {t('save')}
        </Button>
        {onCancel ? (
          <Button type="button" variant="ghost" size="s" onClick={onCancel}>
            {tc('cancel')}
          </Button>
        ) : null}
      </div>
    </form>
  );
}

/** The provider's models with their price per 1M tokens (in / out); the default one is marked. */
function ModelSelect({ status, ...props }: ComponentProps<'select'> & { status: KeyStatus }) {
  const t = useTranslations('ai.settings');
  const locale = useLocale();
  const label = (m: AiModelOption) => {
    const name =
      m.inputPerMTok !== null && m.outputPerMTok !== null
        ? t('modelOption', {
            model: m.id,
            input: formatUsd(m.inputPerMTok, locale),
            output: formatUsd(m.outputPerMTok, locale),
          })
        : m.id;
    return m.isDefault ? t('modelDefault', { label: name }) : name;
  };
  return (
    <select className={SELECT} {...props}>
      {modelOptions(status).map((m) => (
        <option key={m.id} value={m.id}>
          {label(m)}
        </option>
      ))}
    </select>
  );
}
