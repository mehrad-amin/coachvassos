'use client';

import { useEffect, useRef, useState } from 'react';

const DESKTOP_MEDIA_QUERY = '(min-width: 810px)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Progressive-enhancement responsive background video for the Homepage Hero.
 *
 * - Evaluates viewport width (>=810px desktop vs <810px mobile) and
 *   prefers-reduced-motion on the client so only ONE video asset is ever
 *   requested and decoded at a time.
 * - Under prefers-reduced-motion: reduce, renders nothing so the SSR <picture>
 *   poster remains visible with zero video bandwidth usage.
 * - Fades in cleanly once the first frame is ready to avoid layout shift or
 *   blank flashes over the SSR poster image.
 */
export default function HeroBackgroundVideo({ desktopVideo, mobileVideo }) {
  const [mode, setMode] = useState(null); // 'desktop' | 'mobile' | 'reduced' | null
  const [isReady, setIsReady] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const motionMq = window.matchMedia(REDUCED_MOTION_QUERY);
    const desktopMq = window.matchMedia(DESKTOP_MEDIA_QUERY);

    function syncMode() {
      if (motionMq.matches) {
        setMode('reduced');
        setIsReady(false);
        return;
      }
      const nextMode = desktopMq.matches ? 'desktop' : 'mobile';
      setMode((prev) => {
        if (prev !== nextMode) {
          setIsReady(false);
        }
        return nextMode;
      });
    }

    syncMode();
    motionMq.addEventListener('change', syncMode);
    desktopMq.addEventListener('change', syncMode);

    return () => {
      motionMq.removeEventListener('change', syncMode);
      desktopMq.removeEventListener('change', syncMode);
    };
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !mode || mode === 'reduced') return;

    // Ensure muted property is explicitly set for reliable mobile autoplay
    el.muted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay blocked by browser power/data-saver mode: SSR poster stays visible
      });
    }
  }, [mode]);

  if (!mode || mode === 'reduced') {
    return null;
  }

  const activeVideo = mode === 'desktop' ? desktopVideo : mobileVideo;
  const objectPositionClass =
    mode === 'desktop' ? 'object-[50%_26%]' : 'object-[32%_35%]';

  return (
    <video
      key={activeVideo.src}
      ref={videoRef}
      src={activeVideo.src}
      poster={activeVideo.poster}
      width={activeVideo.width}
      height={activeVideo.height}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      onLoadedData={() => setIsReady(true)}
      onCanPlay={() => setIsReady(true)}
      className={[
        'pointer-events-none absolute inset-0 h-full w-full object-cover',
        objectPositionClass,
        'transition-opacity duration-200 motion-reduce:transition-none',
        isReady ? 'opacity-100' : 'opacity-0',
      ].join(' ')}
    />
  );
}
