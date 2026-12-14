'use client';

import { useEffect, useRef, useState } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Viewport-aware, reduced-motion-safe portrait coach video for Coaching Benefits.
 *
 * - Renders an accessible poster image immediately so the frame is never blank.
 * - Under `prefers-reduced-motion: reduce`, never mounts or fetches `<video>`.
 * - Uses IntersectionObserver to defer video loading until the section approaches
 *   the viewport, and pauses/resumes playback based on visibility to avoid
 *   unnecessary autoplay CPU/bandwidth overhead.
 * - Falls back gracefully to the poster image if autoplay is blocked.
 */
export default function BenefitsCoachVideo({ video }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const motionMq = window.matchMedia(REDUCED_MOTION_QUERY);

    function syncMotion() {
      const reduced = motionMq.matches;
      setPrefersReducedMotion(reduced);
      if (reduced) {
        setIsReady(false);
      }
    }

    syncMotion();
    motionMq.addEventListener('change', syncMotion);
    return () => motionMq.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      setIsVisible(true);
      return undefined;
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '250px 0px' },
    );

    const playObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.15 },
    );

    loadObserver.observe(node);
    playObserver.observe(node);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || prefersReducedMotion || !shouldLoad) return;

    if (isVisible) {
      el.muted = true;
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay blocked by browser power/data-saver mode: poster stays visible
          setIsReady(false);
        });
      }
    } else if (!el.paused) {
      el.pause();
    }
  }, [isVisible, prefersReducedMotion, shouldLoad]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[3/4] w-full overflow-hidden rounded-[16px] bg-ink lg:aspect-auto lg:h-[476px] desktop:h-[536px]"
    >
      {/* Always-present portrait poster for initial render, reduced motion, and autoplay fallback */}
      <img
        src={video.poster}
        alt={video.alt}
        width={video.width}
        height={video.height}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-[50%_20%]"
      />

      {!prefersReducedMotion && shouldLoad ? (
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          width={video.width}
          height={video.height}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onLoadedData={() => setIsReady(true)}
          onCanPlay={() => setIsReady(true)}
          className={[
            'pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_20%]',
            'transition-opacity duration-300 motion-reduce:transition-none',
            isReady ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
        />
      ) : null}

      {/* Subtle bottom vignette to anchor the portrait cleanly inside the light container */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/25 to-transparent"
      />
    </div>
  );
}
