'use client';

/**
 * Semantic Back-to-Top button for the Footer.
 *
 * Scrolls smoothly to the top of the page while respecting
 * `prefers-reduced-motion: reduce`.
 */
export default function BackToTopButton({ label = 'Back to top' }) {
  function handleScrollToTop() {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label={label}
      className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[var(--radius-button)] border border-ink/15 bg-surface px-4 py-2 font-sans text-[14px] font-medium uppercase leading-[1.4] tracking-[-0.02em] text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-ink-on-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
    >
      <span>{label}</span>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
      >
        <path
          d="M12 19V5M12 5L6 11M12 5L18 11"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
