'use client';

import { X } from 'lucide-react';
import { Dialog as Primitive } from 'radix-ui';
import type { ReactNode } from 'react';
import { useSheetKeyboard } from '@/shared/hooks/use-sheet-keyboard';

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  closeLabel: string;
  /** Buttons next to the close button (e.g. «History», «New chat»). */
  actions?: ReactNode;
  /** Pinned under the scrolling body (e.g. a message field). */
  footer?: ReactNode;
  children: ReactNode;
};

/**
 * A panel that slides in from the right on desktop (the page stays visible beside it) and fills the
 * screen on phones — above the on-screen keyboard (use-sheet-keyboard), so the footer stays in view.
 */
export function SidePanel({
  open,
  onOpenChange,
  title,
  closeLabel,
  actions,
  footer,
  children,
}: Props) {
  return (
    <Primitive.Root open={open} onOpenChange={onOpenChange}>
      <Primitive.Portal>
        <Primitive.Overlay className="fixed inset-0 z-50 bg-overlay md:bg-overlay/40 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0" />
        <Primitive.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 top-0 bottom-[var(--keyboard-inset,0px)] z-50 flex flex-col bg-card text-card-foreground shadow-modal pt-safe motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:slide-in-from-right motion-safe:data-[state=open]:duration-300 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:slide-out-to-right motion-safe:data-[state=closed]:duration-200 md:left-auto md:w-105 md:border-l md:border-border"
        >
          <SheetKeyboard />
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <Primitive.Title className="min-w-0 flex-1 truncate text-h2">{title}</Primitive.Title>
            {actions}
            <Primitive.Close
              aria-label={closeLabel}
              className="flex size-9 items-center justify-center rounded-control text-muted-foreground outline-none hover:bg-primary/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <X aria-hidden className="size-5" />
            </Primitive.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">{children}</div>
          {footer ? <div className="border-t border-border px-4 py-3 pb-safe">{footer}</div> : null}
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}

/** Lives inside the content, so it runs only while the panel is open (and closing). */
function SheetKeyboard() {
  useSheetKeyboard();
  return null;
}
