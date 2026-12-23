import {
  Gift,
  Globe,
  MousePointerClick,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/shared/lib/utils';
import { FAQ_KEYS, SHOTS } from '../lib/content';
import { faqPage, softwareApplication, webSite } from '../lib/json-ld';
import {
  CONTAINER,
  CheckList,
  CtaLink,
  Eyebrow,
  Faq,
  FeatureRow,
  JsonLd,
  SectionTitle,
  TextLink,
} from './blocks';
import { DragVideo } from './drag-video';
import { BrowserFrame, PhoneFrame, PhoneShot } from './frames';
import { MarketingShell } from './marketing-shell';
import { HeroIn, Reveal } from './reveal';

/** The public home for guests (`/en`): variant B «Family story», with real captures of the app. */
export function LandingPage() {
  const t = useTranslations('landing');
  const faq = FAQ_KEYS.map((k) => ({ q: t(`faq.${k}.q`), a: t(`faq.${k}.a`) }));

  return (
    <MarketingShell>
      <JsonLd data={webSite()} />
      <JsonLd data={softwareApplication(t('meta.description'))} />
      <JsonLd data={faqPage(faq)} />

      {/* Hero */}
      <section aria-labelledby="hero-title" className="overflow-hidden pt-12 md:pt-20">
        <div className={cn(CONTAINER, 'flex flex-col items-center gap-6 text-center')}>
          <HeroIn step={0}>
            <Eyebrow>{t('hero.eyebrow')}</Eyebrow>
          </HeroIn>
          <HeroIn step={1}>
            <h1
              id="hero-title"
              className="max-w-3xl text-display text-balance text-foreground md:text-hero"
            >
              {t('hero.title')} <span className="text-primary-text">{t('hero.titleAccent')}</span>
            </h1>
          </HeroIn>
          <HeroIn step={2}>
            <p className="max-w-2xl text-body text-muted-foreground md:text-h2 md:font-normal">
              {t('hero.lead')}
            </p>
          </HeroIn>
          <HeroIn step={3} className="flex flex-col items-center gap-3 sm:flex-row">
            <CtaLink href="/signup" data-cta="hero">
              {t('hero.cta')}
            </CtaLink>
            <a
              href="#how"
              className="inline-flex h-12 items-center rounded-control px-4 text-body font-medium text-foreground hover:text-primary-text"
            >
              {t('hero.secondary')}
            </a>
          </HeroIn>
          <HeroIn step={4}>
            <p className="text-caption text-muted-foreground">{t('hero.note')}</p>
          </HeroIn>
        </div>

        <div className={cn(CONTAINER, 'relative mt-12 pb-10 md:mt-16 md:pb-16')}>
          <BrowserFrame
            image={SHOTS.desktopDashboard}
            alt={t('hero.desktopAlt')}
            sizes="(min-width: 1152px) 1088px, (min-width: 768px) 92vw, 60vw"
            eager="lcp"
            className="mr-[18%] motion-safe:animate-hero-screen md:mr-24"
          />
          <PhoneShot
            image={SHOTS.mobileHome}
            alt={t('hero.phoneAlt')}
            sizes="(min-width: 768px) 240px, 34vw"
            eager
            className="absolute right-4 bottom-0 w-[34%] motion-safe:animate-hero-phone md:right-8 md:w-60"
          />
        </div>
      </section>

      {/* What you get, in four words each */}
      <section aria-label={t('footer.features')} className="border-y border-border bg-card">
        <ul className={cn(CONTAINER, 'grid grid-cols-2 gap-6 py-8 md:grid-cols-4')}>
          {(
            [
              [MousePointerClick, 'drag'],
              [Users, 'live'],
              [Globe, 'currencies'],
              [Smartphone, 'install'],
            ] as const
          ).map(([Icon, key], i) => (
            <li key={key}>
              <Reveal
                delay={i * 80}
                className="flex items-center gap-3 text-body font-medium text-foreground"
              >
                <Icon aria-hidden className="size-5 shrink-0 text-primary-text" />
                {t(`proof.${key}`)}
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* The drag, recorded on a real phone */}
      <div id="how" className="scroll-mt-16">
        <FeatureRow
          id="drag-title"
          eyebrow={t('drag.eyebrow')}
          title={t('drag.title')}
          lead={t('drag.lead')}
          media={
            <figure className="flex flex-col items-center gap-3">
              <PhoneFrame className="w-64 md:w-72">
                <DragVideo label={t('drag.videoLabel')} />
              </PhoneFrame>
              <figcaption className="text-caption text-muted-foreground">
                {t('drag.caption')}
              </figcaption>
            </figure>
          }
        >
          <CheckList items={[t('drag.p1'), t('drag.p2'), t('drag.p3')]} />
        </FeatureRow>
      </div>

      <div className="bg-card">
        <FeatureRow
          id="together-title"
          eyebrow={t('together.eyebrow')}
          title={t('together.title')}
          lead={t('together.lead')}
          reverse
          media={
            <div className="flex items-center">
              <PhoneShot
                image={SHOTS.mobileRecent}
                alt={t('together.phoneAlt')}
                sizes="(min-width: 768px) 208px, 38vw"
                className="w-2/5 shrink-0"
              />
              <BrowserFrame
                image={SHOTS.desktopMembers}
                alt={t('together.membersAlt')}
                sizes="(min-width: 768px) 360px, 66vw"
                className="relative z-10 -ml-6 min-w-0 flex-1 md:-ml-10"
              />
            </div>
          }
        >
          <CheckList
            items={[t('together.p1'), t('together.p2'), t('together.p3'), t('together.p4')]}
          />
          <TextLink href="/features/shared-family-budget">{t('together.link')}</TextLink>
        </FeatureRow>
      </div>

      <FeatureRow
        id="analytics-title"
        eyebrow={t('analytics.eyebrow')}
        title={t('analytics.title')}
        lead={t('analytics.lead')}
        media={
          <>
            <BrowserFrame
              image={SHOTS.desktopAnalytics}
              alt={t('analytics.alt')}
              sizes="560px"
              className="hidden md:block"
            />
            <PhoneShot
              image={SHOTS.mobileAnalytics}
              alt={t('analytics.alt')}
              sizes="256px"
              className="mx-auto w-64 md:hidden"
            />
          </>
        }
      >
        <CheckList
          items={[t('analytics.p1'), t('analytics.p2'), t('analytics.p3'), t('analytics.p4')]}
        />
        <TextLink href="/features/spending-analytics">{t('analytics.link')}</TextLink>
      </FeatureRow>

      <div className="bg-card">
        <FeatureRow
          id="limits-title"
          eyebrow={t('limits.eyebrow')}
          title={t('limits.title')}
          lead={t('limits.lead')}
          reverse
          media={
            <BrowserFrame
              image={SHOTS.desktopCategories}
              alt={t('limits.alt')}
              sizes="(min-width: 768px) 560px, 92vw"
            />
          }
        >
          <TextLink href="/features/budget-limits">{t('limits.link')}</TextLink>
        </FeatureRow>
      </div>

      <FeatureRow
        id="currencies-title"
        eyebrow={t('currencies.eyebrow')}
        title={t('currencies.title')}
        lead={t('currencies.lead')}
        media={
          <BrowserFrame
            image={SHOTS.desktopWallets}
            alt={t('currencies.alt')}
            sizes="(min-width: 768px) 560px, 92vw"
          />
        }
      >
        <TextLink href="/features/multi-currency">{t('currencies.link')}</TextLink>
      </FeatureRow>

      {/* AI advisor: a text band, no screenshot (a real run is billed to the key's owner) */}
      <section aria-labelledby="ai-title" className="py-16 md:py-24">
        <div
          className={cn(
            CONTAINER,
            'grid gap-8 rounded-card md:grid-cols-2 md:items-center md:gap-16',
          )}
        >
          <Reveal className="flex flex-col gap-4">
            <Eyebrow>{t('ai.eyebrow')}</Eyebrow>
            <SectionTitle id="ai-title">{t('ai.title')}</SectionTitle>
            <p className="text-body text-muted-foreground md:text-h2 md:font-normal">
              {t('ai.lead')}
            </p>
          </Reveal>
          <Reveal
            from="right"
            delay={150}
            className="flex flex-col gap-5 rounded-card border border-border bg-card p-6 shadow-card md:p-8"
          >
            <span
              aria-hidden
              className="flex size-12 items-center justify-center rounded-full bg-palette-violet text-glyph-light"
            >
              <Sparkles className="size-6" />
            </span>
            <CheckList items={[t('ai.p1'), t('ai.p2'), t('ai.p3'), t('ai.p4'), t('ai.p5')]} />
          </Reveal>
        </div>
      </section>

      {/* Promises */}
      <section aria-labelledby="trust-title" className="border-y border-border bg-card py-16">
        <div className={cn(CONTAINER, 'flex flex-col gap-10')}>
          <Reveal>
            <SectionTitle id="trust-title">{t('trust.title')}</SectionTitle>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3">
            {(
              [
                [Gift, 'free', 'bg-palette-emerald'],
                [Smartphone, 'install', 'bg-palette-blue'],
                [ShieldCheck, 'data', 'bg-palette-amber'],
              ] as const
            ).map(([Icon, key, bg], i) => (
              <Reveal key={key} delay={i * 120} className="flex flex-col gap-3">
                <span
                  aria-hidden
                  className={cn(
                    'flex size-11 items-center justify-center rounded-full text-glyph-light',
                    bg,
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <h3 className="text-h2 text-foreground">{t(`trust.${key}Title`)}</h3>
                <p className="text-body text-muted-foreground">{t(`trust.${key}`)}</p>
                {key === 'data' && <TextLink href="/privacy">{t('trust.privacyLink')}</TextLink>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="py-16 md:py-24">
        <div className={cn(CONTAINER, 'grid gap-8 md:grid-cols-3 md:gap-16')}>
          <Reveal>
            <SectionTitle id="faq-title">{t('faq.title')}</SectionTitle>
          </Reveal>
          <div className="md:col-span-2">
            <Faq items={faq} />
          </div>
        </div>
      </section>

      <FinalCta />
    </MarketingShell>
  );
}

export function FinalCta() {
  const t = useTranslations('landing.final');
  return (
    <section aria-labelledby="final-title" className="px-4 pb-16 md:px-8 md:pb-24">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-center gap-5 rounded-card bg-glyph-dark px-6 py-14 text-center shadow-modal md:py-20 dark:bg-card dark:ring-1 dark:ring-border">
        <h2 id="final-title" className="text-display text-balance text-glyph-light md:text-hero">
          {t('title')}
        </h2>
        <p className="text-body text-glyph-light/80 md:text-h2 md:font-normal">{t('lead')}</p>
        <CtaLink href="/signup" data-cta="final">
          {t('cta')}
        </CtaLink>
      </Reveal>
    </section>
  );
}
