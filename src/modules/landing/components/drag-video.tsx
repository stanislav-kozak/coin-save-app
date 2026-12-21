'use client';

import { useEffect, useRef } from 'react';
import { DRAG_VIDEO } from '../lib/content';

/**
 * The real drag recording: loaded only when it nears the screen, played while visible, paused off
 * screen. With reduced motion it shows only its poster (the first frame).
 */
export function DragVideo({ label }: { label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // React does not reliably render the `muted` attribute; autoplay needs the property.
    video.muted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return video.pause();
        // Nothing is fetched until the video nears the screen, not even its poster.
        video.poster = DRAG_VIDEO.poster;
        if (still) return;
        video.preload = 'auto';
        video.play().catch(() => {});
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
      width={DRAG_VIDEO.width}
      height={DRAG_VIDEO.height}
      className="block h-auto w-full"
    >
      <source src={DRAG_VIDEO.webm} type="video/webm" />
      <source src={DRAG_VIDEO.mp4} type="video/mp4" />
    </video>
  );
}
