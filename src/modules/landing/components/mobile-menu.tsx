'use client';

import { Menu, X } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { Link } from '@/shared/i18n/navigation';
import { cn } from '@/shared/lib/utils';
import { ThemeButton } from '@/shared/ui/theme-button';

type Labels = { open: string; close: string; login: string; theme: string };

/**
 * The header's links below `lg`: a disclosure panel under the header with the feature pages,
 * sign-in and the theme switch. The labels come from the server (the marketing pages send no
 * translations to the client).
 */
export function MobileMenu({
  pages,
  current,
  labels,
}: {
  pages: { href: string; label: string }[];
  current?: string;
  labels: Labels;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((v) => !v)}
        className="flex size-10 items-center justify-center rounded-control border border-border bg-card text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
      </button>
      {/* Stays mounted so it can fade and slide both ways; closed, it is inert and invisible
          (visibility flips only after the fade), so nothing in it can be reached. */}
      <div
        id={panelId}
        inert={!open}
        aria-hidden={!open}
        className={cn(
          'absolute inset-x-0 top-full border-b border-border bg-background shadow-modal',
          'transition-[opacity,translate,visibility] duration-200 ease-out motion-reduce:transition-none',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
        )}
      >
        <ul className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-4 md:px-8">
          {pages.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={close}
                aria-current={href === current ? 'page' : undefined}
                className="block rounded-control px-3 py-3 text-body text-foreground hover:bg-primary/10 aria-[current=page]:bg-primary/10 aria-[current=page]:font-medium aria-[current=page]:text-primary-text"
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="mt-2 border-t border-border pt-3">
            <Link
              href="/login"
              onClick={close}
              className="block rounded-control px-3 py-3 text-body font-medium text-foreground hover:bg-primary/10"
            >
              {labels.login}
            </Link>
          </li>
          <li className="flex items-center justify-between px-3 py-2">
            <span className="text-body text-muted-foreground">{labels.theme}</span>
            <ThemeButton />
          </li>
        </ul>
      </div>
    </div>
  );
}
