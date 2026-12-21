import { Check, ChevronDown } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Link } from '@/shared/i18n/navigation';
import { cn } from '@/shared/lib/utils';
import { serializeJsonLd } from '../lib/json-ld';
import { Reveal } from './reveal';

export const CONTAINER = 'mx-auto w-full max-w-6xl px-4 md:px-8';

/** The marketing call to action: the accent deepened to pass WCAG AA with white text. */
export function CtaLink({
  className,
  size = 'l',
  ...props
}: ComponentProps<typeof Link> & { size?: 'm' | 'l' }) {
  return (
    <Link
      className={cn(
        'inline-flex items-center justify-center rounded-control bg-cta font-semibold whitespace-nowrap text-primary-foreground transition-colors outline-none hover:bg-cta-hover focus-visible:ring-2 focus-visible:ring-ring/50',
        size === 'l' ? 'h-12 px-6 text-body' : 'h-10 px-4 text-caption md:text-body',
        className,
      )}
      {...props}
    />
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-caption font-semibold tracking-wider text-primary-text uppercase">
      {children}
    </p>
  );
}

export function SectionTitle({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-h1 text-balance text-foreground md:text-display">
      {children}
    </h2>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-body text-foreground">
          <span
            aria-hidden
            className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-success"
          >
            <Check className="size-3.5" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 rounded-control text-body font-semibold text-primary-text underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      {children} <span aria-hidden>→</span>
    </Link>
  );
}

/**
 * A text column next to a picture; `reverse` puts the picture first on wide screens.
 * On phones the text always comes first.
 */
export function FeatureRow({
  id,
  eyebrow,
  title,
  lead,
  children,
  media,
  reverse = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  children?: ReactNode;
  media: ReactNode;
  reverse?: boolean;
}) {
  return (
    <section aria-labelledby={id} className="py-16 md:py-24">
      <div className={cn(CONTAINER, 'grid items-center gap-10 md:grid-cols-2 md:gap-16')}>
        <Reveal className={cn('flex flex-col gap-4', reverse && 'md:order-2')}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle id={id}>{title}</SectionTitle>
          <p className="text-body text-muted-foreground md:text-h2 md:font-normal">{lead}</p>
          {children && <div className="mt-2 flex flex-col gap-6">{children}</div>}
        </Reveal>
        {/* The picture slides in from its own side, a beat after the text. */}
        <Reveal
          from={reverse ? 'left' : 'right'}
          delay={150}
          className={cn(reverse && 'md:order-1')}
        >
          {media}
        </Reveal>
      </div>
    </section>
  );
}

/** Questions as native disclosures: readable and crawlable without JavaScript. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map(({ q, a }, i) => (
        <Reveal key={q} delay={Math.min(i, 5) * 60}>
          <details className="group rounded-card border border-border bg-card px-5 shadow-card open:pb-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-body font-medium text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
              {q}
              <ChevronDown
                aria-hidden
                className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="text-body text-muted-foreground">{a}</p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
