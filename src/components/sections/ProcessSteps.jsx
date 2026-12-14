'use client';

import { useId, useRef, useState } from 'react';

/**
 * Interactive Four-Step Coaching Process Selector (`#process`).
 *
 * Implements an accessible WAI-ARIA tab pattern (tablist / tab / tabpanel):
 * - Step 1 is selected by default on SSR and initial render.
 * - Supports click activation and roving-tabindex keyboard navigation
 *   (ArrowLeft, ArrowRight, Home, End) with selection following focus.
 * - Selected state uses high-contrast surface inversion plus a non-color-only
 *   bottom indicator border (preserving visibility in forced-colors mode and
 *   preventing layout shift).
 * - All four panels are rendered in the DOM with `hidden` on inactive panels
 *   and a subtle reduced-motion-safe entrance fade on the inner content wrapper.
 */
export default function ProcessSteps({
  steps,
  tablistLabel = 'Coaching process steps',
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const tabRefs = useRef([]);

  function selectStep(index, shouldFocus = false) {
    setActiveIndex(index);
    if (shouldFocus) {
      tabRefs.current[index]?.focus();
    }
  }

  function handleKeyDown(event, index) {
    const lastIndex = steps.length - 1;
    let nextIndex = null;

    if (event.key === 'ArrowRight') {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = lastIndex;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectStep(nextIndex, true);
    }
  }

  return (
    <div className="flex flex-col gap-7 tablet:gap-8">
      {/* Step 1–4 Selector Tabs */}
      <div
        role="tablist"
        aria-label={tablistLabel}
        className="grid grid-cols-4 gap-1.5 sm:inline-flex sm:w-fit sm:flex-wrap sm:gap-2"
      >
        {steps.map((item, index) => {
          const isSelected = index === activeIndex;
          const tabId = `${baseId}-tab-${item.id}`;

          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-label={`${item.label}: ${item.title}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectStep(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={[
                'relative inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[14px] px-2.5 py-2 sm:px-4',
                'font-sans text-[14px] font-medium leading-none tracking-[-0.02em] whitespace-nowrap select-none',
                'transition-colors duration-150 motion-reduce:transition-none',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                isSelected
                  ? 'bg-ink text-ink-on-dark border border-ink after:pointer-events-none after:absolute after:inset-x-3 after:bottom-1.5 after:border-b-2 after:border-accent-soft'
                  : 'bg-surface text-ink-secondary border border-ink/10 hover:border-ink/25 hover:text-ink',
              ].join(' ')}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Selected Step Content Panel */}
      <div className="min-h-[148px] tablet:min-h-[164px]">
        {steps.map((item, index) => {
          const isSelected = index === activeIndex;
          const tabId = `${baseId}-tab-${item.id}`;

          return (
            <div
              key={item.id}
              role="tabpanel"
              aria-labelledby={tabId}
              hidden={!isSelected}
              tabIndex={isSelected ? 0 : undefined}
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent focus-visible:rounded-[8px]"
            >
              <div className={isSelected ? 'process-panel-enter flex flex-col gap-3 tablet:gap-4' : 'flex flex-col gap-3 tablet:gap-4'}>
                <p className="font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-ink-secondary">
                  Step {item.step} / 0{steps.length}
                </p>
                <h3 className="text-balance font-display text-[28px] font-bold uppercase leading-[1.1] tracking-[-0.02em] text-ink tablet:text-[34px] desktop:text-[40px]">
                  {item.title}
                </h3>
                <p className="max-w-[500px] text-pretty font-sans text-[15px] font-normal leading-[1.5] tracking-[-0.02em] text-ink-secondary desktop:text-[18px]">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
