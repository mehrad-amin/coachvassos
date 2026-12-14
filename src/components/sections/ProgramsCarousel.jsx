'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import {
  formatAud,
  getPackageSelectionPayload,
} from '@/data/programs';
import {
  clearSelectedPackage,
  readSelectedPackage,
  saveSelectedPackage,
} from '@/lib/selectedPackage';

function ArrowIcon({ direction = 'next' }) {
  const rotation = direction === 'previous' ? 'rotate-180' : '';

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={rotation}
    >
      <path
        d="M4.16699 10H15.8337M15.8337 10L10.8337 5M15.8337 10L10.8337 15"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckTickIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className="mt-1 shrink-0 text-accent-soft"
    >
      <path
        d="M2.75 7.25L5.5 10L11.25 4.25"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Interactive 4-Package Coaching Carousel (`#programs`).
 *
 * - Desktop (`>=1024px`, 2 complete cards visible at once): all 4 cards live in
 *   one horizontal scroll-snap track; Next/Previous advance 1 card at a time
 *   (`01–02 / 04` -> `02–03 / 04` -> `03–04 / 04`), preventing any empty slide.
 * - Tablet (`768–1023px`) & Mobile (`<=767px`, 1 primary card + peek of next):
 *   native touch swipe + scroll-snap + Previous/Next across all 4 cards
 *   (`01 / 04` -> `04 / 04`).
 * - Reference-faithful `40x40px` `#212727` arrow buttons with focus redirection
 *   when a boundary control disables, plus direct marker buttons.
 * - Semantic WAI-ARIA `radiogroup` per card for package durations/sessions with
 *   live `tabular-nums` AUD (`A$`) total & unit price updates.
 * - Client-side selection handoff (`src/lib/selectedPackage.js`) prepared for
 *   the upcoming `#contact` application form.
 */
export default function ProgramsCarousel({
  services = [],
  mediaByKey = {},
  content = {},
}) {
  const carouselId = useId();
  const trackRef = useRef(null);
  const slideRefs = useRef([]);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const rafRef = useRef(null);
  const settleTimerRef = useRef(null);
  const programmaticTargetRef = useRef(null);
  const activeIndexRef = useRef(0);
  const hasInteractedRef = useRef(false);

  const totalSlides = services.length;

  // Responsive visible card count: 2 on desktop (>=1024px), 1 on tablet/mobile
  const [visibleCount, setVisibleCount] = useState(1);
  // First visible slide index (0 .. maxStartIndex)
  const [startIndex, setStartIndex] = useState(0);
  // Highlighted/focused package index (0 .. totalSlides - 1)
  const [focusedSlideIndex, setFocusedSlideIndex] = useState(0);
  // Polite screen-reader announcement (silent on initial mount)
  const [statusMessage, setStatusMessage] = useState('');

  // Per-service selected package IDs (from centralized defaults)
  const [selectedPackagesByService, setSelectedPackagesByService] = useState(
    () => {
      const initial = {};
      for (const service of services) {
        initial[service.id] =
          service.defaultPackageId || service.packages?.[0]?.id || '';
      }
      return initial;
    }
  );

  // Confirmed package selection payload prepared for the future application form
  const [chosenSelection, setChosenSelection] = useState(null);

  // Sync visibleCount with the `lg` (1024px) two-card breakpoint
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(min-width: 1024px)');

    function updateVisibleCount(matches) {
      const nextVisible = matches ? 2 : 1;
      setVisibleCount(nextVisible);
      setStartIndex((prev) => {
        const clamped = Math.min(prev, Math.max(0, totalSlides - nextVisible));
        activeIndexRef.current = clamped;
        return clamped;
      });
    }

    updateVisibleCount(mediaQuery.matches);

    function handleChange(event) {
      updateVisibleCount(event.matches);
    }

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [totalSlides]);

  // Hydrate previously saved selection from sessionStorage (if any)
  useEffect(() => {
    const saved = readSelectedPackage();
    if (!saved) return;

    const matchingService = services.find(
      (item) => item.id === saved.serviceId
    );
    if (!matchingService) return;

    const matchingPkg = matchingService.packages?.find(
      (pkg) => pkg.id === saved.packageId
    );
    if (!matchingPkg) return;

    setSelectedPackagesByService((prev) => ({
      ...prev,
      [saved.serviceId]: saved.packageId,
    }));
    setChosenSelection(saved);
  }, [services]);

  const maxStartIndex = Math.max(0, totalSlides - visibleCount);
  const isAtStart = startIndex <= 0;
  const isAtEnd = startIndex >= maxStartIndex;

  const getSlideScrollLeft = useCallback((track, slideNode) => {
    const trackRect = track.getBoundingClientRect();
    const slideRect = slideNode.getBoundingClientRect();
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const rawTarget = track.scrollLeft + (slideRect.left - trackRect.left);
    return Math.max(0, Math.min(maxScroll, rawTarget));
  }, []);

  const getNearestStartIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track || slideRefs.current.length === 0) return 0;

    let bestIndex = 0;
    let bestDistance = Infinity;

    const upperBound = Math.max(0, totalSlides - visibleCount);
    for (let i = 0; i <= upperBound; i += 1) {
      const node = slideRefs.current[i];
      if (!node) continue;
      const targetLeft = getSlideScrollLeft(track, node);
      const distance = Math.abs(track.scrollLeft - targetLeft);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = i;
      }
    }

    return bestIndex;
  }, [getSlideScrollLeft, totalSlides, visibleCount]);

  const announceRange = useCallback(
    (nextStart, highlightIndex) => {
      if (visibleCount > 1) {
        const end = Math.min(totalSlides, nextStart + visibleCount);
        const firstTitle = services[nextStart]?.title || '';
        const lastTitle = services[end - 1]?.title || '';
        setStatusMessage(
          `Showing packages ${nextStart + 1} to ${end} of ${totalSlides}: ${firstTitle} and ${lastTitle}.`
        );
      } else {
        const target = services[highlightIndex ?? nextStart];
        if (!target) return;
        setStatusMessage(
          `Showing package ${nextStart + 1} of ${totalSlides}: ${target.title}.`
        );
      }
    },
    [services, totalSlides, visibleCount]
  );

  const scrollToStartIndex = useCallback(
    (targetStart, { highlightIndex, redirectFocusFrom } = {}) => {
      const clampedStart = Math.max(0, Math.min(maxStartIndex, targetStart));
      const nextHighlight =
        typeof highlightIndex === 'number' ? highlightIndex : clampedStart;

      hasInteractedRef.current = true;
      activeIndexRef.current = clampedStart;
      setStartIndex(clampedStart);
      setFocusedSlideIndex(nextHighlight);
      announceRange(clampedStart, nextHighlight);

      const track = trackRef.current;
      const targetNode = slideRefs.current[clampedStart];

      if (track && targetNode) {
        const targetLeft = getSlideScrollLeft(track, targetNode);
        const prefersReducedMotion =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        programmaticTargetRef.current = {
          index: clampedStart,
          targetLeft,
        };

        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = window.setTimeout(() => {
          programmaticTargetRef.current = null;
        }, prefersReducedMotion ? 50 : 600);

        track.scrollTo({
          left: targetLeft,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }

      // Redirect focus when a Previous/Next button becomes disabled while focused
      if (redirectFocusFrom === 'previous' && clampedStart === 0) {
        nextBtnRef.current?.focus();
      } else if (
        redirectFocusFrom === 'next' &&
        clampedStart === maxStartIndex
      ) {
        prevBtnRef.current?.focus();
      }
    },
    [announceRange, getSlideScrollLeft, maxStartIndex]
  );

  // Sync active index when user swipes or scrolls the track natively
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function clearProgrammaticLock() {
      if (programmaticTargetRef.current) {
        programmaticTargetRef.current = null;
        window.clearTimeout(settleTimerRef.current);
      }
    }

    function handleSettled() {
      const pending = programmaticTargetRef.current;
      if (pending) {
        const reachedTarget =
          Math.abs(track.scrollLeft - pending.targetLeft) <= 2;
        programmaticTargetRef.current = null;
        if (reachedTarget) {
          activeIndexRef.current = pending.index;
          setStartIndex(pending.index);
          return;
        }
      }

      const nearest = getNearestStartIndex();
      activeIndexRef.current = nearest;
      setStartIndex((prev) => {
        if (prev !== nearest && hasInteractedRef.current) {
          setFocusedSlideIndex(nearest);
          announceRange(nearest, nearest);
        }
        return nearest;
      });
    }

    function handleScroll() {
      hasInteractedRef.current = true;

      const pending = programmaticTargetRef.current;
      if (pending) {
        if (Math.abs(track.scrollLeft - pending.targetLeft) <= 2) {
          programmaticTargetRef.current = null;
          window.clearTimeout(settleTimerRef.current);
        } else {
          window.clearTimeout(settleTimerRef.current);
          settleTimerRef.current = window.setTimeout(handleSettled, 220);
          return;
        }
      }

      if (!('onscrollend' in window)) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = window.setTimeout(handleSettled, 180);
      }

      if (rafRef.current) return;

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        if (programmaticTargetRef.current) return;
        const nearest = getNearestStartIndex();
        activeIndexRef.current = nearest;
        setStartIndex(nearest);
      });
    }

    track.addEventListener('scroll', handleScroll, { passive: true });
    track.addEventListener('touchstart', clearProgrammaticLock, {
      passive: true,
    });
    track.addEventListener('wheel', clearProgrammaticLock, { passive: true });
    track.addEventListener('pointerdown', clearProgrammaticLock, {
      passive: true,
    });

    const supportsScrollEnd = 'onscrollend' in window;
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', handleSettled);
    }

    return () => {
      track.removeEventListener('scroll', handleScroll);
      track.removeEventListener('touchstart', clearProgrammaticLock);
      track.removeEventListener('wheel', clearProgrammaticLock);
      track.removeEventListener('pointerdown', clearProgrammaticLock);
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', handleSettled);
      }
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
      window.clearTimeout(settleTimerRef.current);
    };
  }, [announceRange, getNearestStartIndex]);

  function handleSelectPackageOption(serviceIndex, service, pkg) {
    setFocusedSlideIndex(serviceIndex);
    setSelectedPackagesByService((prev) => ({
      ...prev,
      [service.id]: pkg.id,
    }));
    setStatusMessage(
      `${service.title}: ${pkg.label} selected — ${formatAud(pkg.totalPrice)} (${formatAud(pkg.effectivePrice)}${pkg.unitLabel}).`
    );

    if (chosenSelection && chosenSelection.serviceId === service.id) {
      const updatedPayload = getPackageSelectionPayload(service, pkg);
      setChosenSelection(updatedPayload);
      saveSelectedPackage(updatedPayload);
    }
  }

  function handleRadioGroupKeyDown(event, serviceIndex, service, currentIndex) {
    const pkgs = service.packages || [];
    if (pkgs.length === 0) return;

    let nextIndex = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % pkgs.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + pkgs.length) % pkgs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = pkgs.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();

    const nextPkg = pkgs[nextIndex];
    handleSelectPackageOption(serviceIndex, service, nextPkg);

    const nextRadio = document.getElementById(
      `${carouselId}-${service.id}-pkg-${nextPkg.id}`
    );
    nextRadio?.focus();
  }

  function handleChoosePackage(serviceIndex, service, pkg) {
    setFocusedSlideIndex(serviceIndex);
    const payload = getPackageSelectionPayload(service, pkg);
    if (!payload) return;

    setChosenSelection(payload);
    saveSelectedPackage(payload);
    setStatusMessage(
      `Saved ${payload.serviceTitle} — ${payload.packageLabel} (${payload.formattedTotalPrice}) for your coaching application.`
    );

    if (typeof document !== 'undefined') {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        const prefersReducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        contactSection.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }
  }

  function handleClearSelection() {
    setChosenSelection(null);
    clearSelectedPackage();
    setStatusMessage('Cleared selected coaching package.');
  }

  if (totalSlides === 0) {
    return null;
  }

  const visibleEndNumber = Math.min(totalSlides, startIndex + visibleCount);
  const counterLabel =
    visibleCount > 1
      ? `${String(startIndex + 1).padStart(2, '0')}–${String(visibleEndNumber).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`
      : `${String(startIndex + 1).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={content.carouselAriaLabel || 'Coaching services and packages'}
      className="mt-8 tablet:mt-10 desktop:mt-12"
    >
      {/* Carousel Controls Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 tablet:mb-8">
        {/* Active Position Indicator & Direct Slide Markers */}
        <div className="flex items-center gap-4">
          <span
            data-testid="carousel-counter"
            className="font-mono text-[12px] uppercase tracking-[0.06em] text-ink-on-dark/80 tabular-nums"
          >
            {counterLabel}
          </span>

          <nav
            aria-label="Choose a coaching package"
            className="flex items-center gap-1"
          >
            {services.map((service, index) => {
              const isVisibleInWindow =
                index >= startIndex && index < startIndex + visibleCount;
              const isPrimaryActive =
                visibleCount > 1
                  ? index === focusedSlideIndex && isVisibleInWindow
                  : index === startIndex;

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() =>
                    scrollToStartIndex(Math.min(index, maxStartIndex), {
                      highlightIndex: index,
                    })
                  }
                  aria-current={isPrimaryActive ? 'true' : undefined}
                  aria-label={`View ${service.title} (${index + 1} of ${totalSlides})`}
                  className="group inline-flex min-h-[28px] min-w-[28px] cursor-pointer items-center justify-center rounded-[6px] px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                >
                  <span
                    aria-hidden="true"
                    className={[
                      'block h-1.5 rounded-[var(--radius-pill-bar)] transition-all duration-200 motion-reduce:transition-none',
                      isPrimaryActive
                        ? 'w-7 bg-background'
                        : isVisibleInWindow
                          ? 'w-4 bg-ink-on-dark/65'
                          : 'w-2.5 bg-ink-on-dark/30 group-hover:bg-ink-on-dark/55',
                    ].join(' ')}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Reference-Faithful Previous / Next Buttons (40x40px, #212727, 8px radius) */}
        <div className="flex items-center gap-2">
          <button
            ref={prevBtnRef}
            type="button"
            disabled={isAtStart}
            onClick={() =>
              scrollToStartIndex(activeIndexRef.current - 1, {
                redirectFocusFrom: 'previous',
              })
            }
            aria-label="Previous coaching package"
            className={[
              'inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-button)] bg-ink text-ink-on-dark',
              'transition-colors duration-200 motion-reduce:transition-none touch-manipulation',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft',
              isAtStart
                ? 'cursor-not-allowed opacity-40'
                : 'cursor-pointer hover:bg-ink-deep',
            ].join(' ')}
          >
            <ArrowIcon direction="previous" />
          </button>

          <button
            ref={nextBtnRef}
            type="button"
            disabled={isAtEnd}
            onClick={() =>
              scrollToStartIndex(activeIndexRef.current + 1, {
                redirectFocusFrom: 'next',
              })
            }
            aria-label="Next coaching package"
            className={[
              'inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-button)] bg-ink text-ink-on-dark',
              'transition-colors duration-200 motion-reduce:transition-none touch-manipulation',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft',
              isAtEnd
                ? 'cursor-not-allowed opacity-40'
                : 'cursor-pointer hover:bg-ink-deep',
            ].join(' ')}
          >
            <ArrowIcon direction="next" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll-Snap Carousel Track (4 Cards) */}
      <div
        ref={trackRef}
        role="group"
        aria-label="Coaching packages"
        className="programs-carousel-track relative flex gap-3 sm:gap-6 xl:gap-8"
      >
        {services.map((service, serviceIndex) => {
          const isSlideHighlighted = serviceIndex === focusedSlideIndex;
          const media = mediaByKey[service.mediaKey] || null;
          const selectedPkgId =
            selectedPackagesByService[service.id] || service.defaultPackageId;
          const activePkg =
            service.packages.find((pkg) => pkg.id === selectedPkgId) ||
            service.packages[0];

          const isChosenForApplication =
            chosenSelection?.serviceId === service.id &&
            chosenSelection?.packageId === activePkg.id;

          const optionGridClass =
            service.packages.length === 3
              ? 'mt-2.5 grid grid-cols-3 gap-2'
              : 'mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4';

          return (
            <article
              key={service.id}
              ref={(el) => {
                slideRefs.current[serviceIndex] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${serviceIndex + 1} of ${totalSlides}: ${service.title}`}
              onClick={() => setFocusedSlideIndex(serviceIndex)}
              className={[
                'flex shrink-0 snap-start snap-always flex-col justify-between rounded-[var(--radius-card)] border p-5 tablet:p-7 desktop:p-8',
                'basis-[92%] sm:basis-[82%] lg:basis-[calc(50%-12px)] xl:basis-[calc(50%-16px)]',
                'transition-colors duration-200 motion-reduce:transition-none',
                isSlideHighlighted
                  ? 'border-ink-on-dark/28 bg-ink/55'
                  : 'border-ink-on-dark/14 bg-ink/42 hover:border-ink-on-dark/24',
              ].join(' ')}
            >
              <div>
                {/* 1. Relevant Package Image (Consistent 16:10 / 4:3 Ratio) */}
                {media ? (
                  <div className="relative overflow-hidden rounded-[12px] bg-ink-deep aspect-[4/3] tablet:aspect-[16/10]">
                    <img
                      src={media.src}
                      alt={media.alt}
                      width={media.width}
                      height={media.height}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: media.objectPosition || '50% 35%' }}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-deep/85 via-ink-deep/30 to-transparent"
                    />
                    {/* 2. Package Category / Status Label */}
                    <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-[6px] bg-ink/85 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.04em] text-ink-on-dark backdrop-blur-[2px]">
                        <span
                          aria-hidden="true"
                          className={[
                            'h-2 w-1 rounded-[var(--radius-pill-bar)]',
                            service.isFeaturedService
                              ? 'bg-accent'
                              : 'bg-accent-soft',
                          ].join(' ')}
                        />
                        {service.badge}
                      </span>
                      <span className="rounded-[6px] bg-ink/85 px-2 py-1 font-mono text-[11px] text-ink-on-dark/80">
                        {service.indexLabel}
                      </span>
                    </div>
                  </div>
                ) : null}

                {/* 3. Package Name & 4. Compelling Description + Intended Customer */}
                <div className="mt-6">
                  <h3 className="font-display text-[26px] tablet:text-[30px] desktop:text-[32px] font-bold uppercase leading-[1.15] tracking-[-0.02em] text-ink-on-dark">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-[14px] desktop:text-[16px] font-normal leading-[1.5] tracking-[-0.015em] text-ink-on-dark/85 text-pretty">
                    {service.shortSummary}
                  </p>
                  {service.idealFor ? (
                    <p className="mt-2 font-sans text-[13px] leading-[1.45] tracking-[-0.01em] text-ink-on-dark/65 text-pretty">
                      {service.idealFor}
                    </p>
                  ) : null}
                </div>

                {/* 5. Selectable Commitment / Session / Duration Options */}
                <div className="mt-6">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      id={`${carouselId}-${service.id}-selector-label`}
                      className="font-mono text-[11px] uppercase tracking-[0.05em] text-ink-on-dark/70"
                    >
                      {service.selectorLabel}
                    </span>
                    {activePkg.badge ? (
                      <span className="rounded-[4px] bg-accent-soft/18 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.05em] text-accent-soft">
                        {activePkg.badge}
                      </span>
                    ) : null}
                  </div>

                  <div
                    role="radiogroup"
                    aria-labelledby={`${carouselId}-${service.id}-selector-label`}
                    className={optionGridClass}
                  >
                    {service.packages.map((pkg, pkgIndex) => {
                      const isSelected = pkg.id === activePkg.id;
                      return (
                        <button
                          key={pkg.id}
                          id={`${carouselId}-${service.id}-pkg-${pkg.id}`}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          tabIndex={isSelected ? 0 : -1}
                          onClick={(event) => {
                            event.stopPropagation();
                            handleSelectPackageOption(
                              serviceIndex,
                              service,
                              pkg
                            );
                          }}
                          onKeyDown={(event) =>
                            handleRadioGroupKeyDown(
                              event,
                              serviceIndex,
                              service,
                              pkgIndex
                            )
                          }
                          className={[
                            'relative flex min-h-[48px] cursor-pointer flex-col items-start justify-center rounded-[8px] border px-2.5 py-2 text-left',
                            'transition-colors duration-150 motion-reduce:transition-none touch-manipulation',
                            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft',
                            isSelected
                              ? 'border-background bg-background text-ink'
                              : 'border-ink-on-dark/15 bg-ink-on-dark/[0.04] text-ink-on-dark/88 hover:border-ink-on-dark/35 hover:bg-ink-on-dark/[0.08]',
                          ].join(' ')}
                        >
                          {isSelected ? (
                            <span
                              aria-hidden="true"
                              className="absolute left-1.5 top-2 bottom-2 w-1 rounded-[var(--radius-pill-bar)] bg-accent"
                            />
                          ) : null}
                          <span
                            className={[
                              'font-sans text-[13px] font-semibold leading-[1.2] tracking-[-0.015em]',
                              isSelected ? 'pl-2' : '',
                            ].join(' ')}
                          >
                            {pkg.label}
                          </span>
                          <span
                            className={[
                              'mt-0.5 font-mono text-[11px] leading-[1.2] tabular-nums',
                              isSelected
                                ? 'pl-2 text-ink-secondary'
                                : 'text-ink-on-dark/60',
                            ].join(' ')}
                          >
                            {formatAud(pkg.totalPrice)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 6. Prominent Selected Price & 7. Price Context */}
                <div className="mt-5 rounded-[12px] border border-ink-on-dark/12 bg-ink-deep/45 px-4 py-4 tablet:px-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-[38px] desktop:text-[44px] font-bold leading-none tracking-[-0.03em] text-ink-on-dark tabular-nums">
                        {formatAud(activePkg.totalPrice)}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-ink-on-dark/65">
                        AUD indicative
                      </span>
                    </div>

                    <span className="font-sans text-[15px] desktop:text-[16px] font-semibold leading-[1.3] tracking-[-0.015em] text-accent-soft tabular-nums">
                      {formatAud(activePkg.effectivePrice)}
                      {activePkg.unitLabel}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-ink-on-dark/10 pt-2">
                    <span className="font-sans text-[13px] text-ink-on-dark/75">
                      {activePkg.commitmentNote}
                    </span>
                    {activePkg.savingsText ? (
                      <span className="font-mono text-[11px] uppercase tracking-[0.03em] text-accent-soft">
                        {activePkg.savingsText}
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* 8. Included Features */}
                <div className="mt-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-ink-on-dark/70">
                    {service.includedHeading}
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-x-5 gap-y-2 tablet:grid-cols-2">
                    {service.included.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-sans text-[14px] leading-[1.45] tracking-[-0.015em] text-ink-on-dark/90"
                      >
                        <CheckTickIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 9. Availability/Scope Note & 10. Primary CTA */}
              <div className="mt-7 border-t border-ink-on-dark/12 pt-5">
                {service.availabilityNote ? (
                  <p className="mb-4 font-mono text-[11px] leading-[1.5] text-ink-on-dark/70">
                    {service.availabilityNote}
                  </p>
                ) : null}

                <Button
                  type="button"
                  variant={isChosenForApplication ? 'secondary' : 'primary'}
                  fullWidth
                  onClick={(event) => {
                    event.stopPropagation();
                    handleChoosePackage(serviceIndex, service, activePkg);
                  }}
                >
                  {isChosenForApplication
                    ? content.ctaSelectedLabel || 'Package Selected'
                    : content.ctaLabel || 'Choose This Package'}
                </Button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Selected Package Handoff Summary (Ready for Future #contact Application Form) */}
      {chosenSelection ? (
        <div
          role="region"
          aria-label="Selected coaching package summary"
          className="mt-6 flex flex-col justify-between gap-4 rounded-[12px] border border-ink-on-dark/22 bg-ink/70 px-5 py-4 tablet:flex-row tablet:items-center"
        >
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-1 h-5 w-1 shrink-0 rounded-[var(--radius-pill-bar)] bg-accent"
            />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-accent-soft">
                Selected for Coaching Application
              </p>
              <p className="mt-0.5 font-sans text-[15px] desktop:text-[16px] font-semibold leading-[1.4] tracking-[-0.015em] text-ink-on-dark tabular-nums">
                {chosenSelection.serviceTitle} · {chosenSelection.packageLabel}{' '}
                — {chosenSelection.formattedTotalPrice}{' '}
                <span className="font-normal text-ink-on-dark/75">
                  ({chosenSelection.formattedEffectivePrice})
                </span>
              </p>
              <p className="mt-1 font-sans text-[13px] leading-[1.45] text-ink-on-dark/72">
                Your selection is saved and ready to prefill your coaching
                application.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClearSelection}
            className="w-fit shrink-0 cursor-pointer rounded-[6px] border border-ink-on-dark/20 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.05em] text-ink-on-dark/80 transition-colors hover:border-ink-on-dark/45 hover:text-ink-on-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
          >
            Clear selection
          </button>
        </div>
      ) : null}

      {/* Understated Provisional Pricing Disclosure */}
      {content.pricingDisclosure ? (
        <p className="mt-6 font-sans text-[13px] desktop:text-[14px] font-normal leading-[1.5] tracking-[-0.01em] text-ink-on-dark/68">
          {content.pricingDisclosure}
        </p>
      ) : null}

      {/* Visually Hidden Polite Live Region for Screen Readers */}
      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </div>
  );
}
