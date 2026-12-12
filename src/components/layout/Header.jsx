'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site';

/**
 * Floating Pill Header & Expandable Navigation Menu.
 *
 * Matches https://trainer-sgs.framer.website/ compact floating pill layout
 * across desktop, tablet, and mobile:
 * - Fixed top-left floating pill (`10px 16px` mobile/tablet <=809.98px; `40px 40px` >=810px)
 * - 44px height, 12px radius top bar with uppercase text wordmark and 44x32px morphing pill trigger
 * - Expands into a dark charcoal (#212727) dropdown card (16px radius, 12px padding) with 8 nav links
 * - Enhanced with full keyboard accessibility: Escape-to-close with focus restoration,
 *   outside-click dismissal, ARIA disclosure attributes, and visible focus states.
 */
export default function Header({
  brandName = siteConfig.coach.brandName,
  items = siteConfig.navigation.primary,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();
  const triggerRef = useRef(null);

  // Close menu whenever the route pathname changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Escape key closes the open menu and restores focus to the trigger button
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  function toggleMenu() {
    setIsOpen((prev) => !prev);
  }

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="pointer-events-none fixed top-0 left-0 z-50 w-full px-4 py-[10px] tablet:px-10 tablet:pt-10 tablet:pb-[10px]">
      {/* Skip to main content link for keyboard navigation */}
      <a
        href="#main-content"
        className="pointer-events-auto sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-1/2 focus:z-[60] focus:-translate-x-1/2 focus:rounded-[var(--radius-button)] focus:bg-accent focus:px-4 focus:py-2 focus:font-sans focus:text-[14px] focus:font-medium focus:text-accent-soft focus:outline-2 focus:outline-offset-2 focus:outline-ink"
      >
        Skip to main content
      </a>

      {/* Click-outside dismissal layer: prevents accidental background taps on mobile, transparent on tablet+ */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={closeMenu}
          className="pointer-events-auto fixed inset-0 z-40 bg-ink-deep/15 tablet:bg-transparent"
        />
      )}

      <div className="mx-auto flex w-full max-w-[1440px] items-start">
        <nav
          aria-label="Primary"
          className="pointer-events-auto relative z-50 flex w-max min-w-[182px] flex-col gap-2"
        >
          {/* Floating Top Bar Pill */}
          <div
            className={[
              'flex h-[44px] w-full items-center justify-between gap-4 rounded-[12px] py-[6px] pl-4 pr-[6px]',
              'transition-colors duration-200 motion-reduce:transition-none',
              isOpen
                ? 'bg-ink text-ink-on-dark'
                : 'bg-surface text-ink ring-1 ring-ink/[0.06]',
            ].join(' ')}
          >
            <Link
              href="/"
              onClick={closeMenu}
              aria-label={`${brandName} — Home`}
              className={[
                'inline-flex items-center rounded-[6px] font-display text-[20px] font-bold uppercase leading-none tracking-[-0.04em] whitespace-nowrap',
                'transition-colors duration-200 motion-reduce:transition-none',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                isOpen ? 'text-ink-on-dark' : 'text-ink',
              ].join(' ')}
            >
              {brandName}
            </Link>

            {/* Reference Morphing Pill Toggle Button (44px x 32px) */}
            <button
              ref={triggerRef}
              type="button"
              onClick={toggleMenu}
              aria-expanded={isOpen}
              aria-controls={menuId}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={[
                'group relative h-8 w-[44px] shrink-0 cursor-pointer overflow-hidden rounded-[10px]',
                'transition-colors duration-200 motion-reduce:transition-none',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                isOpen ? 'bg-surface' : 'bg-ink',
              ].join(' ')}
            >
              <span
                aria-hidden="true"
                className={[
                  'pointer-events-none absolute left-2 right-2 h-1 rounded-[var(--radius-pill-bar)]',
                  'transition-all duration-200 ease-out motion-reduce:transition-none',
                  isOpen
                    ? 'bottom-2 bg-ink group-hover:bottom-[6px] group-hover:left-[6px] group-hover:right-[6px]'
                    : 'top-2 bg-surface group-hover:top-[6px] group-hover:left-[6px] group-hover:right-[6px]',
                ].join(' ')}
              />
            </button>
          </div>

          {/* Expandable Navigation Dropdown Card */}
          {isOpen && (
            <div
              id={menuId}
              className="animate-nav-menu w-full rounded-[var(--radius-card)] bg-ink p-3 text-ink-on-dark"
            >
              <ul className="flex flex-col items-start">
                {items.map((item) => {
                  const isCurrentPage =
                    item.href === '/'
                      ? pathname === '/'
                      : !item.href.startsWith('/#') && pathname === item.href;

                  return (
                    <li key={item.href} className="w-full">
                      <Link
                        href={item.href}
                        prefetch={false}
                        onClick={closeMenu}
                        aria-current={isCurrentPage ? 'page' : undefined}
                        className={[
                          'block w-full rounded-[var(--radius-button)] px-3 py-1 font-sans text-[16px] desktop:text-[20px] font-normal leading-[1.4] tracking-[-0.02em]',
                          'transition-colors duration-150 motion-reduce:transition-none',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                          isCurrentPage
                            ? 'text-ink-on-dark'
                            : 'text-placeholder hover:text-ink-on-dark focus-visible:text-ink-on-dark',
                        ].join(' ')}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
