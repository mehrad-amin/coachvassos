'use client';

import { useState } from 'react';
import { siteConfig } from '@/config/site';

/**
 * Post-Hero Coaching Highlights Ticker (`#social-proof`)
 *
 * Recreates the reference site's full-bleed pure white (`#ffffff`, `84px` height,
 * `24px 0` padding) scrolling strip immediately below the dark Hero.
 *
 * Truthfulness & Reusability:
 * - Populated from `siteConfig.highlightsTicker` so future Coach Rise clients can
 *   swap in verified proof metrics or coaching highlights without changing markup.
 * - Uses only verified Joel Vassos 1:1 online coaching facts (zero invented stats,
 *   ratings, client counts, or credentials).
 *
 * Accessibility & Performance:
 * - Pure CSS compositor animation (`transform: translate3d(-50%, 0, 0)`), enabled
 *   only under `@media (prefers-reduced-motion: no-preference)`.
 * - Under `prefers-reduced-motion: reduce`, renders as a clean wrapped static list
 *   with the duplicate loop track hidden so all items remain readable without clipping.
 * - Duplicate track is `aria-hidden="true"` so screen readers read each item once.
 * - Pauses on hover/focus-within and includes a keyboard-accessible Pause/Play
 *   control (WCAG 2.2.2) tucked unobtrusively at the right edge.
 */
function TickerGroup({ items, isDuplicate = false }) {
  return (
    <ul
      aria-hidden={isDuplicate ? 'true' : undefined}
      className={`flex shrink-0 items-center ${
        isDuplicate
          ? 'marquee-duplicate flex-nowrap'
          : 'flex-wrap justify-center gap-y-2 motion-safe:flex-nowrap motion-safe:justify-start'
      }`}
    >
      {items.map((item, index) => (
        <li
          key={isDuplicate ? `dup-${index}-${item}` : `${index}-${item}`}
          className="flex h-[36px] shrink-0 items-center gap-6 px-3 tablet:gap-8 tablet:px-4"
        >
          <span
            aria-hidden="true"
            className="font-sans text-[16px] desktop:text-[20px] font-semibold leading-[1.4] tracking-[-0.02em] text-ink select-none"
          >
            *
          </span>
          <span className="whitespace-nowrap font-sans text-[16px] desktop:text-[20px] font-semibold uppercase leading-[1.4] tracking-[-0.02em] text-ink">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function HighlightsTicker({
  ticker = siteConfig.highlightsTicker,
}) {
  const [isPaused, setIsPaused] = useState(false);

  if (!ticker?.items?.length) {
    return null;
  }

  return (
    <section
      id="social-proof"
      aria-label={ticker.ariaLabel || 'Coaching highlights'}
      className="relative w-full overflow-hidden bg-surface py-6 text-ink"
    >
      <div className="relative flex min-h-[36px] w-full items-center px-4 motion-safe:px-0">
        <div
          className="marquee-track items-center"
          data-paused={isPaused ? 'true' : 'false'}
        >
          <TickerGroup items={ticker.items} />
          <TickerGroup items={ticker.items} isDuplicate />
        </div>

        {/* Unobtrusive WCAG 2.2.2 Pause / Play control (hidden when reduced-motion is active) */}
        <div className="marquee-toggle pointer-events-none absolute inset-y-0 right-0 z-10 items-center bg-gradient-to-l from-surface via-surface/95 to-transparent pl-8 pr-3 tablet:pl-10 tablet:pr-5">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={
              isPaused
                ? 'Play coaching highlights ticker'
                : 'Pause coaching highlights ticker'
            }
            className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-surface text-ink transition-colors duration-150 hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {isPaused ? (
              <svg
                aria-hidden="true"
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="currentColor"
              >
                <path d="M3 2.25v7.5L9.5 6 3 2.25z" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="currentColor"
              >
                <rect x="2.5" y="2" width="2.5" height="8" rx="0.5" />
                <rect x="7" y="2" width="2.5" height="8" rx="0.5" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
