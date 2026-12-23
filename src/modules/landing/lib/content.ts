import type { StaticImageData } from 'next/image';
import desktopAnalytics from '../assets/desktop-analytics.webp';
import desktopCategories from '../assets/desktop-categories.webp';
import desktopDashboard from '../assets/desktop-dashboard.webp';
import desktopMembers from '../assets/desktop-members.webp';
import desktopWallets from '../assets/desktop-wallets.webp';
import mobileAnalytics from '../assets/mobile-analytics.webp';
import mobileHome from '../assets/mobile-home.webp';
import mobileRecent from '../assets/mobile-recent.webp';

/**
 * Real captures of the live app (docs/superpowers/landing-capture.js → landing-convert.mjs): rerun
 * both when the UI changes, so the marketing pages keep showing what users will actually get.
 */
export const SHOTS = {
  desktopAnalytics,
  desktopCategories,
  desktopDashboard,
  desktopMembers,
  desktopWallets,
  mobileAnalytics,
  mobileHome,
  mobileRecent,
} satisfies Record<string, StaticImageData>;

export const DRAG_VIDEO = {
  webm: '/landing/drag.webm',
  mp4: '/landing/drag.mp4',
  poster: '/landing/drag-poster.webp',
  width: 600,
  height: 1298,
};

/** The search-landing feature pages, `/en/features/<slug>`. */
export const FEATURE_SLUGS = [
  'shared-family-budget',
  'spending-analytics',
  'budget-limits',
  'multi-currency',
] as const;
export type FeatureSlug = (typeof FEATURE_SLUGS)[number];

export const isFeatureSlug = (s: string): s is FeatureSlug =>
  (FEATURE_SLUGS as readonly string[]).includes(s);

/** A feature page block's picture: a browser window (desktop shot) or a phone (mobile shot). */
export type Shot = { image: StaticImageData; frame: 'browser' | 'phone' } | null;

/** The pictures of each feature page's three blocks (b1–b3), in order; the copy is in messages. */
export const FEATURE_SHOTS: Record<FeatureSlug, [Shot, Shot, Shot]> = {
  'shared-family-budget': [
    { image: desktopMembers, frame: 'browser' },
    { image: mobileRecent, frame: 'phone' },
    null,
  ],
  'spending-analytics': [
    { image: desktopAnalytics, frame: 'browser' },
    { image: mobileAnalytics, frame: 'phone' },
    null,
  ],
  'budget-limits': [
    { image: desktopCategories, frame: 'browser' },
    { image: mobileHome, frame: 'phone' },
    { image: desktopDashboard, frame: 'browser' },
  ],
  'multi-currency': [
    { image: desktopWallets, frame: 'browser' },
    { image: desktopDashboard, frame: 'browser' },
    null,
  ],
};

/** The landing FAQ, in order (copy: `landing.faq.<key>.q/a`). */
export const FAQ_KEYS = [
  'free',
  'claude',
  'bank',
  'members',
  'devices',
  'separate',
  'currencies',
  'spreadsheet',
  'data',
] as const;
