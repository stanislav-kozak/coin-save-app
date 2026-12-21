import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/shared/lib/utils';

export type RevealFrom = 'up' | 'left' | 'right';

/**
 * Content that rises (or slides in from a side) the first time it scrolls into view. The work is
 * done by REVEAL_SCRIPT and the `[data-reveal]` rules in globals.css: no React state, so it runs
 * before hydration, and without JavaScript (or with reduced motion) everything is simply shown.
 */
export function Reveal({
  from = 'up',
  delay = 0,
  className,
  children,
}: {
  from?: RevealFrom;
  /** ms, to stagger items of a row. */
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      data-reveal={from}
      // The script marks the element `data-shown` before React hydrates it.
      suppressHydrationWarning
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * Runs in <head>: turns the reveal on (unless reduced motion or no IntersectionObserver) and marks
 * every `[data-reveal]` as it is parsed — or added later by a client navigation — `data-shown`
 * the first time it enters the viewport. Once per element per page load.
 */
export const REVEAL_SCRIPT = `(function(){var d=document.documentElement;if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('reveal');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.setAttribute('data-shown','');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});function scan(n){if(n.nodeType!==1)return;if(n.hasAttribute('data-reveal')&&!n.hasAttribute('data-shown'))io.observe(n);n.querySelectorAll('[data-reveal]:not([data-shown])').forEach(function(el){io.observe(el)})}new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(scan)})}).observe(d,{childList:true,subtree:true})})();`;

/**
 * The first screen's entrance, on first paint: pure CSS (no script, nothing to wait for), each
 * `step` a little later than the one before. Reduced motion shows it at once.
 */
export function HeroIn({
  step,
  className,
  children,
}: {
  step: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn('motion-safe:animate-hero-rise', className)}
      style={{ animationDelay: `${step * 90}ms` }}
    >
      {children}
    </div>
  );
}
