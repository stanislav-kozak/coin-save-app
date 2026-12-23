import { useTranslations } from 'next-intl';
import { Link } from '@/shared/i18n/navigation';
import { cn } from '@/shared/lib/utils';
import { FEATURE_SHOTS, FEATURE_SLUGS, type FeatureSlug } from '../lib/content';
import { breadcrumbs, faqPage } from '../lib/json-ld';
import { CONTAINER, CtaLink, Eyebrow, Faq, JsonLd, SectionTitle } from './blocks';
import { BrowserFrame, PhoneShot } from './frames';
import { FinalCta } from './landing-page';
import { CookieSettingsButton } from '@/shared/ui/analytics';
import { MarketingShell } from './marketing-shell';
import { HeroIn, Reveal } from './reveal';

const BLOCKS = ['b1', 'b2', 'b3'] as const;
type Block = (typeof BLOCKS)[number];
type PageKey =
  'nav' | 'eyebrow' | 'title' | 'lead' | Block | `${Block}Title` | `faq${1 | 2}${'q' | 'a'}`;

/** A search landing for one feature: H1 = the phrase people search for, real screenshots, FAQ. */
export function FeaturePage({ slug }: { slug: FeatureSlug }) {
  const t = useTranslations('landing');
  const p = (key: PageKey) => t(`pages.${slug}.${key}`);
  const faq = ([1, 2] as const).map((n) => ({ q: p(`faq${n}q`), a: p(`faq${n}a`) }));
  const shots = FEATURE_SHOTS[slug];

  return (
    <MarketingShell current={slug}>
      <JsonLd
        data={breadcrumbs([
          { name: t('breadcrumb.home'), path: '/en' },
          { name: p('nav'), path: `/en/features/${slug}` },
        ])}
      />
      <JsonLd data={faqPage(faq)} />

      <section aria-labelledby="page-title" className="pt-10 pb-12 md:pt-16 md:pb-20">
        <div className={cn(CONTAINER, 'flex flex-col gap-5')}>
          <HeroIn step={0}>
            <nav aria-label={t('breadcrumb.features')}>
              <ol className="flex flex-wrap items-center gap-2 text-caption text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-foreground">
                    {t('breadcrumb.home')}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-foreground">
                  {p('nav')}
                </li>
              </ol>
            </nav>
          </HeroIn>
          <HeroIn step={1}>
            <Eyebrow>{p('eyebrow')}</Eyebrow>
          </HeroIn>
          <HeroIn step={2}>
            <h1
              id="page-title"
              className="max-w-3xl text-display text-balance text-foreground md:text-hero"
            >
              {p('title')}
            </h1>
          </HeroIn>
          <HeroIn step={3}>
            <p className="max-w-2xl text-body text-muted-foreground md:text-h2 md:font-normal">
              {p('lead')}
            </p>
          </HeroIn>
          <HeroIn step={4} className="self-start">
            <CtaLink href="/signup" data-cta="feature">
              {t('hero.cta')}
            </CtaLink>
          </HeroIn>
        </div>
      </section>

      {BLOCKS.map((b, i) => {
        const shot = shots[i];
        return (
          <section
            key={b}
            aria-labelledby={`${b}-title`}
            className={cn('py-12 md:py-20', i % 2 === 0 && 'bg-card')}
          >
            <div
              className={cn(
                CONTAINER,
                'grid items-center gap-10',
                shot && 'md:grid-cols-2 md:gap-16',
              )}
            >
              <Reveal className={cn('flex max-w-2xl flex-col gap-4', i % 2 === 1 && 'md:order-2')}>
                <SectionTitle id={`${b}-title`}>{p(`${b}Title`)}</SectionTitle>
                <p className="text-body text-muted-foreground md:text-h2 md:font-normal">{p(b)}</p>
              </Reveal>
              {shot && (
                <Reveal
                  from={i % 2 === 1 ? 'left' : 'right'}
                  delay={150}
                  className={cn(i % 2 === 1 && 'md:order-1')}
                >
                  {shot.frame === 'phone' ? (
                    <PhoneShot
                      image={shot.image}
                      alt={p(`${b}Title`)}
                      sizes="256px"
                      className="mx-auto w-56 md:w-64"
                    />
                  ) : (
                    <BrowserFrame
                      image={shot.image}
                      alt={p(`${b}Title`)}
                      sizes="(min-width: 768px) 560px, 92vw"
                    />
                  )}
                </Reveal>
              )}
            </div>
          </section>
        );
      })}

      <section aria-labelledby="faq-title" className="py-12 md:py-20">
        <div className={cn(CONTAINER, 'grid gap-8 md:grid-cols-3 md:gap-16')}>
          <Reveal>
            <SectionTitle id="faq-title">{t('faq.title')}</SectionTitle>
          </Reveal>
          <div className="md:col-span-2">
            <Faq items={faq} />
          </div>
        </div>
      </section>

      <MoreFeatures current={slug} />
      <FinalCta />
    </MarketingShell>
  );
}

function MoreFeatures({ current }: { current: FeatureSlug }) {
  const t = useTranslations('landing');
  return (
    <nav aria-labelledby="more-title" className={cn(CONTAINER, 'pb-16')}>
      <h2 id="more-title" className="mb-4 text-h2 text-foreground">
        {t('footer.features')}
      </h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {FEATURE_SLUGS.filter((s) => s !== current).map((s, i) => (
          <Reveal key={s} delay={i * 100}>
            <Link
              href={`/features/${s}`}
              className="flex h-full items-center rounded-card border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-card-raised"
            >
              <span className="text-body font-medium text-foreground">{t(`pages.${s}.nav`)}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </nav>
  );
}

export function PrivacyPage() {
  const t = useTranslations('landing.privacy');
  const items = ['store', 'never', 'sell', 'cookies', 'ai', 'apps', 'export'] as const;
  return (
    <MarketingShell>
      <article className={cn(CONTAINER, 'flex max-w-3xl flex-col gap-8 py-12 md:py-20')}>
        <header className="flex flex-col gap-4">
          <HeroIn step={0}>
            <h1 className="text-display text-foreground md:text-hero">{t('title')}</h1>
          </HeroIn>
          <HeroIn step={1}>
            <p className="text-body text-muted-foreground md:text-h2 md:font-normal">{t('lead')}</p>
          </HeroIn>
        </header>
        {items.map((k) => (
          <section key={k} aria-labelledby={`${k}-title`} className="flex flex-col gap-2">
            <h2 id={`${k}-title`} className="text-h2 text-foreground">
              {t(`${k}Title`)}
            </h2>
            <p className="text-body text-muted-foreground">{t(k)}</p>
            {k === 'cookies' && (
              <CookieSettingsButton className="self-start text-body font-medium text-primary-text hover:underline" />
            )}
          </section>
        ))}
      </article>
    </MarketingShell>
  );
}
