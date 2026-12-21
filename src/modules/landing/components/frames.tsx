import Image, { type StaticImageData } from 'next/image';
import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/utils';

/** A desktop screenshot in a plain browser window. */
export function BrowserFrame({
  image,
  alt,
  sizes,
  eager = false,
  className,
}: {
  image: StaticImageData;
  alt: string;
  sizes: string;
  /** Above the fold: load at once; `lcp` preloads it from the head (the page's one LCP image). */
  eager?: boolean | 'lcp';
  className?: string;
}) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-card border border-border bg-card shadow-modal',
        className,
      )}
    >
      <div aria-hidden className="flex h-7 items-center gap-1.5 border-b border-border px-3 md:h-8">
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
      </div>
      <Image
        src={image}
        alt={alt}
        sizes={sizes}
        {...(eager === 'lcp' ? { preload: true } : { loading: eager ? 'eager' : 'lazy' })}
        placeholder="blur"
        className="h-auto w-full"
      />
    </div>
  );
}

/** A phone: a dark bezel around a mobile screenshot (or the drag recording). */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-3xl border-6 border-glyph-dark bg-glyph-dark shadow-modal dark:ring-1 dark:ring-border',
        className,
      )}
    >
      <div className="overflow-hidden rounded-2xl">{children}</div>
    </div>
  );
}

export function PhoneShot({
  image,
  alt,
  sizes,
  eager = false,
  className,
}: {
  image: StaticImageData;
  alt: string;
  sizes: string;
  /** Above the fold: load at once; `lcp` preloads it from the head (the page's one LCP image). */
  eager?: boolean;
  className?: string;
}) {
  return (
    <PhoneFrame className={className}>
      <Image
        src={image}
        alt={alt}
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        placeholder="blur"
        className="h-auto w-full"
      />
    </PhoneFrame>
  );
}
