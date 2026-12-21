import { BRAND_NAME } from '@/shared/constants/site';

/* The social preview image (next/og renders it to PNG with Satori: inline styles only, no CSS
   variables — so the design system's light-theme values are spelled out here). */
const BG = '#fdfbf9';
const INK = '#1c1917';
const MUTED = '#78716c';
const ACCENT = '#c2410c';
const ARC = '#f97350';
const COIN = '#f59e0b';

export const OG_SIZE = { width: 1200, height: 630 };

export function OgCard({ eyebrow, title, note }: { eyebrow: string; title: string; note: string }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: BG,
        color: INK,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <svg width="64" height="64" viewBox="0 0 64 64">
          <circle
            cx="32"
            cy="32"
            r="24"
            fill="none"
            stroke={ARC}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray="120 151"
            transform="rotate(40 32 32)"
          />
          <circle cx="32" cy="32" r="8" fill={COIN} />
        </svg>
        <span style={{ fontSize: 40, fontWeight: 700 }}>{BRAND_NAME}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <span style={{ fontSize: 30, color: ACCENT, fontWeight: 600 }}>{eyebrow}</span>
        <span style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1 }}>
          {title}
        </span>
      </div>
      <span style={{ fontSize: 28, color: MUTED }}>{note}</span>
    </div>
  );
}
