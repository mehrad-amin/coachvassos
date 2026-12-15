'use client';

import { useState } from 'react';

/**
 * Accessible Single-Open FAQ Accordion (`#faq`).
 *
 * Matches the Framer reference's white rounded-card (`16px` radius) accordion
 * stack with the first question expanded by default, while implementing
 * WAI-ARIA + Modern Web Guidance custom accordion semantics:
 * - Each question heading (`<h3>`) wraps a native `<button type="button">`
 *   so screen reader users can navigate by heading and activate cleanly.
 * - Maintains `aria-expanded`, `aria-controls`, stable unique panel IDs,
 *   and `hidden` on collapsed panels so closed answers stay out of tab order
 *   and assistive technology noise.
 * - Single-open behavior keeps the FAQ compact and scannable; clicking an
 *   open question collapses it.
 * - Respects `prefers-reduced-motion` via CSS media queries and Tailwind
 *   `motion-reduce:transition-none`.
 */
export default function FAQAccordion({ items = [] }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  if (!items || items.length === 0) {
    return null;
  }

  function handleToggle(id) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <div className="flex w-full flex-col gap-3 tablet:gap-4">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className="rounded-[var(--radius-card)] border border-ink/[0.06] bg-surface transition-colors duration-200 motion-reduce:transition-none"
          >
            <h3 className="m-0">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(item.id)}
                className={[
                  'group flex w-full cursor-pointer items-center justify-between gap-4 rounded-[var(--radius-card)] px-5 py-4 text-left tablet:px-6 tablet:py-5',
                  'font-sans text-[16px] font-semibold leading-[1.35] tracking-[-0.02em] text-ink tablet:text-[18px] desktop:text-[20px]',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                ].join(' ')}
              >
                <span className="text-pretty">{item.question}</span>

                {/* Crisp geometric + / - indicator */}
                <span
                  aria-hidden="true"
                  className={[
                    'relative flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px]',
                    'transition-colors duration-200 motion-reduce:transition-none',
                    isOpen
                      ? 'bg-ink text-ink-on-dark'
                      : 'bg-background text-ink group-hover:bg-ink group-hover:text-ink-on-dark',
                  ].join(' ')}
                >
                  {/* Horizontal bar (always visible) */}
                  <span className="h-[2px] w-3.5 rounded-full bg-current" />
                  {/* Vertical bar (collapses smoothly when expanded) */}
                  <span
                    className={[
                      'absolute h-3.5 w-[2px] rounded-full bg-current transition-transform duration-200 ease-out motion-reduce:transition-none',
                      isOpen ? 'scale-y-0 opacity-0' : 'scale-y-100 opacity-100',
                    ].join(' ')}
                  />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className={isOpen ? 'faq-panel-enter px-5 pb-5 tablet:px-6 tablet:pb-6' : ''}
            >
              <p className="border-t border-ink/[0.08] pt-4 text-pretty font-sans text-[15px] font-normal leading-[1.55] tracking-[-0.015em] text-ink-secondary tablet:text-[16px] desktop:text-[17px]">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
