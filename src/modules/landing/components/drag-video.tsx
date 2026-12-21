'use client';

import { useEffect, useRef } from 'react';
import { DRAG_VIDEO } from '../lib/content';

/**
 * The real drag recording: loaded only when it nears the screen, played while visible, paused off
 * screen. With reduced motion it stays on its poster (the first frame).
 */
export function DragVideo({ label }: { label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // React does not reliably render the `muted` attribute; autoplay needs the property.
    video.muted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.preload = 'auto';
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      poster={DRAG_VIDEO.poster}
      width={DRAG_VIDEO.width}
      height={DRAG_VIDEO.height}
      className="block h-auto w-full"
    >
      <source src={DRAG_VIDEO.webm} type="video/webm" />
      <source src={DRAG_VIDEO.mp4} type="video/mp4" />
    </video>
  );
}
