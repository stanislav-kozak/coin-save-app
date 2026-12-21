'use client';

import { ThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';

/**
 * The marketing pages' only client context: the theme (same storage as the app's, so a choice made
 * on one carries to the other). No data layer, realtime or service worker — they stay light.
 */
export function MarketingProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
