import type { ReactNode } from 'react';
import { AuthLayout } from '@/modules/auth';
import { LocaleSwitcher } from '@/modules/shell';
import { Analytics, ConsentBanner } from '@/shared/ui/analytics';
import { ThemeButton } from '@/shared/ui/theme-button';

// Composed here: `shell` already depends on `auth`, so `auth` can't import these switchers itself.
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <AuthLayout
      actions={
        <>
          <ThemeButton />
          <LocaleSwitcher saveToAccount={false} />
        </>
      }
    >
      {children}
      {/* Visitor analytics on the public auth pages (not verify/reset: see isTrackedPath). */}
      <ConsentBanner />
      <Analytics />
    </AuthLayout>
  );
}
