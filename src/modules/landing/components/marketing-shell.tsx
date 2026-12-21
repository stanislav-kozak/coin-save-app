import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Link } from '@/shared/i18n/navigation';
import { cn } from '@/shared/lib/utils';
import { Logo } from '@/shared/ui/logo';
import { CookieSettingsButton } from '@/shared/ui/analytics';
import { ThemeButton } from '@/shared/ui/theme-button';
import { FEATURE_SLUGS, type FeatureSlug } from '../lib/content';
import { CONTAINER, CtaLink } from './blocks';
import { MobileMenu } from './mobile-menu';

/**
 * Header, main and footer shared by the landing, the feature pages and the privacy page.
 * `current`: the feature page being shown, marked in the header's page links.
 */
export function MarketingShell({
  children,
  current,
}: {
  children: ReactNode;
  current?: FeatureSlug;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <MarketingHeader current={current} />
      {/* clip: pictures sliding in from a side must not widen the page on phones. */}
      <main id="main" className="flex-1 overflow-x-clip">
        {children}
      </main>
      <MarketingFooter />
    </div>
  );
}

function MarketingHeader({ current }: { current?: FeatureSlug }) {
  const t = useTranslations('landing.nav');
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 pt-safe backdrop-blur">
      <nav aria-label={t('label')} className={cn(CONTAINER, 'flex h-16 items-center gap-4')}>
        <Link href="/" aria-label={t('home')} className="rounded-control">
          <Logo />
        </Link>
        {/* The feature pages; on phones they are in the footer. */}
        <ul className="ml-auto hidden items-center gap-1 lg:flex">
          {FEATURE_SLUGS.map((slug) => (
            <li key={slug}>
              <Link
                href={`/features/${slug}`}
                aria-current={slug === current ? 'page' : undefined}
                className="rounded-control px-3 py-2 text-body text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:bg-primary/10 aria-[current=page]:font-medium aria-[current=page]:text-primary-text"
              >
                {t(`pages.${slug}`)}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/login"
          className="ml-2 hidden rounded-control px-2 py-1 text-body font-medium whitespace-nowrap text-foreground hover:text-primary-text lg:block"
        >
          {t('login')}
        </Link>
        <span className="hidden lg:contents">
          <ThemeButton />
        </span>
        <CtaLink href="/signup" size="m" className="ml-auto lg:ml-0" data-cta="header">
          {t('start')}
        </CtaLink>
        <MobileMenu
          pages={FEATURE_SLUGS.map((slug) => ({
            href: `/features/${slug}`,
            label: t(`pages.${slug}`),
          }))}
          current={current && `/features/${current}`}
          labels={{
            open: t('menuOpen'),
            close: t('menuClose'),
            login: t('login'),
            theme: t('theme'),
          }}
        />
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
          <Link href="/signup" className={linkClass} data-cta="footer">
            {t('footer.signup')}
          </Link>
          <CookieSettingsButton className={cn(linkClass, 'text-left')} />
        </nav>
      </div>
      <p className={cn(CONTAINER, 'pb-10 text-caption text-muted-foreground')}>
        {t('footer.copyright', { year: new Date().getFullYear() })}
      </p>
    </footer>
  );
}
