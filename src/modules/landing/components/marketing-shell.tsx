import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Link } from '@/shared/i18n/navigation';
import { cn } from '@/shared/lib/utils';
import { Logo } from '@/shared/ui/logo';
import { ThemeButton } from '@/shared/ui/theme-button';
import { FEATURE_SLUGS } from '../lib/content';
import { CONTAINER, CtaLink } from './blocks';

/** Header, main and footer shared by the landing, the feature pages and the privacy page. */
export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <MarketingHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <MarketingFooter />
    </div>
  );
}

function MarketingHeader() {
  const t = useTranslations('landing.nav');
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 pt-safe backdrop-blur">
      <nav aria-label={t('label')} className={cn(CONTAINER, 'flex h-16 items-center gap-4')}>
        <Link href="/" aria-label={t('home')} className="rounded-control">
          <Logo />
        </Link>
        {/* A plain link: on the landing itself it only scrolls (a router navigation to the
            rewritten `/en` would drop the hash). */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- see above */}
        <a
          href="/en#features"
          className="ml-auto hidden rounded-control px-2 py-1 text-body text-muted-foreground hover:text-foreground md:block"
        >
          {t('features')}
        </a>
        <Link
          href="/login"
          className="ml-auto rounded-control px-2 py-1 text-body font-medium text-foreground hover:text-primary-text md:ml-0"
        >
          {t('login')}
        </Link>
        <ThemeButton />
        <CtaLink href="/signup" size="m">
          {t('start')}
        </CtaLink>
      </nav>
    </header>
  );
}

function MarketingFooter() {
  const t = useTranslations('landing');
  const linkClass = 'text-body text-muted-foreground hover:text-foreground';
  return (
    <footer className="border-t border-border bg-card">
      <div className={cn(CONTAINER, 'grid gap-10 py-12 md:grid-cols-3')}>
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="text-body text-muted-foreground">{t('footer.tagline')}</p>
        </div>
        <nav aria-labelledby="footer-features" className="flex flex-col gap-2">
          <h2 id="footer-features" className="text-caption font-semibold text-foreground uppercase">
            {t('footer.features')}
          </h2>
          {FEATURE_SLUGS.map((slug) => (
            <Link key={slug} href={`/features/${slug}`} className={linkClass}>
              {t(`pages.${slug}.nav`)}
            </Link>
          ))}
        </nav>
        <nav aria-labelledby="footer-company" className="flex flex-col gap-2">
          <h2 id="footer-company" className="text-caption font-semibold text-foreground uppercase">
            {t('footer.company')}
          </h2>
          <Link href="/privacy" className={linkClass}>
            {t('footer.privacy')}
          </Link>
          <Link href="/login" className={linkClass}>
            {t('footer.login')}
          </Link>
          <Link href="/signup" className={linkClass}>
            {t('footer.signup')}
          </Link>
        </nav>
      </div>
      <p className={cn(CONTAINER, 'pb-10 text-caption text-muted-foreground')}>
        {t('footer.copyright', { year: new Date().getFullYear() })}
      </p>
    </footer>
  );
}
