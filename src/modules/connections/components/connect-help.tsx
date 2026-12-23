'use client';

import { Check, Copy } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { SITE_URL } from '@/shared/constants/site';
import { cn } from '@/shared/lib/utils';

/** The MCP server's address: always the production one (OAuth sends the browser back there). */
export const MCP_URL = `${SITE_URL}/api/mcp`;
const CLAUDE_CODE = `claude mcp add --transport http coinsave ${MCP_URL}`;

/** A line of code with a copy button; «Скопійовано» for two seconds. */
function CopyLine({ id, label, value }: { id: string; label: string; value: string }) {
  const t = useTranslations('connections.help');
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <div className="flex flex-col gap-1">
      <span id={id} className="text-caption text-muted-foreground">
        {label}
      </span>
      <div className="flex items-center gap-2 rounded-control border border-border bg-background py-1 pr-1 pl-3">
        <code className="min-w-0 flex-1 overflow-x-auto text-caption whitespace-nowrap text-foreground">
          {value}
        </code>
        <button
          type="button"
          aria-describedby={id}
          onClick={() =>
            void navigator.clipboard?.writeText(value).then(
              () => setCopied(true),
              () => undefined,
            )
          }
          className={cn(
            'flex h-8 shrink-0 items-center gap-1 rounded-control px-2 text-caption font-medium outline-none hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-ring/50',
            copied ? 'text-success' : 'text-primary',
          )}
        >
          {copied ? (
            <Check aria-hidden className="size-4" />
          ) : (
            <Copy aria-hidden className="size-4" />
          )}
          <span aria-live="polite">{copied ? t('copied') : t('copy')}</span>
        </button>
      </div>
    </div>
  );
}

/** «Як підключити до Claude»: the address and where to paste it. */
export function ConnectHelp() {
  const t = useTranslations('connections.help');
  return (
    <div className="flex flex-col gap-4">
      <p className="text-body text-muted-foreground">{t('intro')}</p>
      <CopyLine id="mcp-url" label={t('url')} value={MCP_URL} />
      <div className="flex flex-col gap-1">
        <span className="text-body font-medium">{t('appsTitle')}</span>
        <ol className="flex list-decimal flex-col gap-1 pl-5 text-body text-muted-foreground">
          <li>{t('apps1')}</li>
          <li>{t('apps2')}</li>
          <li>{t('apps3')}</li>
        </ol>
      </div>
      <CopyLine id="mcp-code" label={t('code')} value={CLAUDE_CODE} />
    </div>
  );
}
