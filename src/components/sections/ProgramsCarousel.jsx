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
 * Interactive Programs & Coaching Packages Carousel (`#programs`).
 *
 * Implements:
 * - Native horizontal scroll-snap track (`overscroll-behavior-x: contain`)
 *   with touch swipe on mobile/tablet and clean 2-card editorial view on desktop.
 * - Working Previous/Next buttons (`40x40px`, `#212727`, `8px` radius matching
 *   reference controls) with focus redirection when an end button disables.
 * - Direct slide marker buttons with non-color-only active affordance.
 * - Keyboard-accessible WAI-ARIA `radiogroup` per service for package options
 *   with live AUD (`A$`) total + effective unit price updates.
 * - Reusable client-side handoff state (`src/lib/selectedPackage.js`) prepared
 *   for the future `#contact` application form without inventing a fake route.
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
  const hasInteractedRef = useRef(false);

  // Active slide index (0-based)
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  // Polite screen-reader status announcement (silent on initial mount)
  const [statusMessage, setStatusMessage] = useState('');

  // Per-service selected package IDs (initialized from centralized defaults)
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

  // Hydrate previously saved selection from sessionStorage (if any)
  useEffect(() => {
    const saved = readSelectedPackage();
    if (!saved) return;

    const matchingServiceIndex = services.findIndex(
      (item) => item.id === saved.serviceId
    );
    if (matchingServiceIndex === -1) return;

    const matchingService = services[matchingServiceIndex];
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

  const totalSlides = services.length;
  const isAtStart = activeSlideIndex <= 0;
  const isAtEnd = activeSlideIndex >= totalSlides - 1;

  const getNearestSlideIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track || slideRefs.current.length === 0) return 0;

    // If track does not overflow horizontally (e.g., 2 cards fit at >=1440px),
    // keep current index driven by explicit clicks/arrows.
    if (track.scrollWidth <= track.clientWidth + 4) {
      return null;
    }

    const trackRect = track.getBoundingClientRect();
    let bestIndex = 0;
    let bestDistance = Infinity;

    slideRefs.current.forEach((node, index) => {
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const distance = Math.abs(rect.left - trackRect.left);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = index;
      }
    });

    return bestIndex;
  }, []);

  const announceSlide = useCallback(
    (index) => {
      const target = services[index];
      if (!target) return;
      setStatusMessage(
        `Showing coaching service ${index + 1} of ${totalSlides}: ${target.title}.`
      );
    },
    [services, totalSlides]
  );

  const navigateToSlide = useCallback(
    (targetIndex, { redirectFocusFrom } = {}) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, targetIndex));
      hasInteractedRef.current = true;
      setActiveSlideIndex(clamped);
      announceSlide(clamped);

      const track = trackRef.current;
      const targetNode = slideRefs.current[clamped];

      if (track && targetNode && track.scrollWidth > track.clientWidth + 4) {
        const trackRect = track.getBoundingClientRect();
        const nodeRect = targetNode.getBoundingClientRect();
        const deltaX = nodeRect.left - trackRect.left;
        const prefersReducedMotion =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        track.scrollBy({
          left: deltaX,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }

      // Redirect focus when a Previous/Next button becomes disabled while focused
      if (redirectFocusFrom === 'previous' && clamped === 0) {
        nextBtnRef.current?.focus();
      } else if (
        redirectFocusFrom === 'next' &&
        clamped === totalSlides - 1
      ) {
        prevBtnRef.current?.focus();
      }
    },
    [announceSlide, totalSlides]
  );

  // Sync active slide when user swipes or scrolls the track directly
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function handleSettled() {
      const nearest = getNearestSlideIndex();
      if (nearest === null) return;
      setActiveSlideIndex((prev) => {
        if (prev !== nearest && hasInteractedRef.current) {
          announceSlide(nearest);
        }
        return nearest;
      });
    }

    function handleScroll() {
      hasInteractedRef.current = true;
      if (rafRef.current) return;

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const nearest = getNearestSlideIndex();
        if (nearest !== null) {
          setActiveSlideIndex(nearest);
        }
      });

      if (!('onscrollend' in window)) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = window.setTimeout(handleSettled, 140);
      }
    }

    track.addEventListener('scroll', handleScroll, { passive: true });
    const supportsScrollEnd = 'onscrollend' in window;
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', handleSettled);
    }

    return () => {
      track.removeEventListener('scroll', handleScroll);
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', handleSettled);
      }
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
      window.clearTimeout(settleTimerRef.current);
    };
  }, [announceSlide, getNearestSlideIndex]);

  function handleSelectPackageOption(serviceIndex, service, pkg) {
    setActiveSlideIndex(serviceIndex);
    setSelectedPackagesByService((prev) => ({
      ...prev,
      [service.id]: pkg.id,
    }));
    setStatusMessage(
      `${service.title}: ${pkg.label} selected — ${formatAud(pkg.totalPrice)} (${formatAud(pkg.effectivePrice)}${pkg.unitLabel}).`
    );

    // If this service is already the visitor's chosen application package, keep handoff payload in sync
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
    setActiveSlideIndex(serviceIndex);
    const payload = getPackageSelectionPayload(service, pkg);
    if (!payload) return;

    setChosenSelection(payload);
    saveSelectedPackage(payload);
    setStatusMessage(
      `Saved ${payload.serviceTitle} — ${payload.packageLabel} (${payload.formattedTotalPrice}) for your coaching application.`
    );

    // Connect smoothly to the future `#contact` section only when it exists in the DOM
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

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={content.carouselAriaLabel || 'Coaching services and packages'}
      className="mt-8 tablet:mt-10 desktop:mt-12"
    >
      {/* Carousel Controls Bar — Top-left on mobile/tablet, top-right on desktop */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 tablet:mb-8">
        {/* Direct Slide Markers & Active Counter */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-ink-on-dark/75 tabular-nums">
            {String(activeSlideIndex + 1).padStart(2, '0')} /{' '}
            {String(totalSlides).padStart(2, '0')}
          </span>

          <nav
            aria-label="Choose a coaching service"
            className="flex items-center gap-1.5"
          >
            {services.map((service, index) => {
              const isCurrent = index === activeSlideIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => navigateToSlide(index)}
                  aria-current={isCurrent ? 'true' : undefined}
                  aria-label={`View ${service.title} (${index + 1} of ${totalSlides})`}
                  className="group inline-flex min-h-[28px] min-w-[28px] cursor-pointer items-center justify-center rounded-[6px] px-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                >
                  <span
                    aria-hidden="true"
                    className={[
                      'block h-1.5 rounded-[var(--radius-pill-bar)] transition-all duration-200 motion-reduce:transition-none',
                      isCurrent
                        ? 'w-7 bg-background'
                        : 'w-2.5 bg-ink-on-dark/35 group-hover:bg-ink-on-dark/65',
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
              navigateToSlide(activeSlideIndex - 1, {
                redirectFocusFrom: 'previous',
              })
            }
            aria-label="Previous coaching service"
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
              navigateToSlide(activeSlideIndex + 1, {
                redirectFocusFrom: 'next',
              })
            }
            aria-label="Next coaching service"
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

      {/* Horizontal Scroll-Snap Carousel Track */}
      <div
        ref={trackRef}
        role="group"
        aria-label="Coaching services"
        className="programs-carousel-track flex gap-4 sm:gap-6 xl:gap-8"
      >
        {services.map((service, serviceIndex) => {
          const isSlideActive = serviceIndex === activeSlideIndex;
          const media = mediaByKey[service.mediaKey] || null;
          const selectedPkgId =
            selectedPackagesByService[service.id] || service.defaultPackageId;
          const activePkg =
            service.packages.find((pkg) => pkg.id === selectedPkgId) ||
            service.packages[0];

          const isChosenForApplication =
            chosenSelection?.serviceId === service.id &&
            chosenSelection?.packageId === activePkg.id;

          return (
            <article
              key={service.id}
              ref={(el) => {
                slideRefs.current[serviceIndex] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${serviceIndex + 1} of ${totalSlides}: ${service.title}`}
              onClick={() => setActiveSlideIndex(serviceIndex)}
              className={[
                'flex shrink-0 snap-start flex-col justify-between rounded-[var(--radius-card)] border p-5 tablet:p-7 desktop:p-8',
                'basis-[88%] sm:basis-[84%] tablet:basis-[76%] xl:basis-[calc(50%-16px)]',
                'transition-colors duration-200 motion-reduce:transition-none',
                isSlideActive
                  ? 'border-ink-on-dark/28 bg-ink/55'
                  : 'border-ink-on-dark/12 bg-ink/38 hover:border-ink-on-dark/22',
              ].join(' ')}
            >
              <div>
                {/* Authentic Coach Media Frame */}
                {media ? (
                  <div className="relative overflow-hidden rounded-[12px] bg-ink-deep aspect-[4/3] tablet:aspect-[16/10]">
                    <img
                      src={media.src}
                      alt={media.alt}
                      width={media.width}
                      height={media.height}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: media.objectPosition || '50% 30%' }}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-deep/80 via-ink-deep/30 to-transparent"
                    />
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

                {/* Service Title & Positioning */}
                <div className="mt-6">
                  <h3 className="font-display text-[26px] tablet:text-[30px] desktop:text-[32px] font-bold uppercase leading-[1.15] tracking-[-0.02em] text-ink-on-dark">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-[14px] desktop:text-[16px] font-normal leading-[1.5] tracking-[-0.015em] text-ink-on-dark/82 text-pretty">
                    {service.shortSummary}
                  </p>
                </div>

                {/* Interactive Package Option Selector (WAI-ARIA Radiogroup) */}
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
                    className="mt-2.5 grid grid-cols-2 gap-2 tablet:grid-cols-4"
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
                            'relative flex min-h-[48px] cursor-pointer flex-col items-start justify-center rounded-[8px] border px-3 py-2 text-left',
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

                {/* Dynamic Price Readout */}
                <div className="mt-5 rounded-[12px] border border-ink-on-dark/12 bg-ink-deep/45 px-4 py-4 tablet:px-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-[38px] desktop:text-[44px] font-bold leading-none tracking-[-0.03em] text-ink-on-dark tabular-nums">
                        {formatAud(activePkg.totalPrice)}
                      </span>
                      <span className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink-on-dark/65">
                        AUD total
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

                {/* Package Inclusions */}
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

              {/* Card Footer: Availability Note + Primary CTA */}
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
