import Link from 'next/link';

/**
 * Reference-Faithful Primary & Secondary CTA Button.
 *
 * Matches https://trainer-sgs.framer.website/ button geometry & interaction:
 * - Height: 48px, Border radius: 8px, Font: Geist 500 14px uppercase (-0.02em)
 * - Default: 4px x 24px vertical indicator pill on the left (`left: 16px`), padding `8px 16px 8px 28px`
 * - Hover: Left pill expands to fill button background while original background
 *   collapses into a 4px x 24px vertical bar on the right (`right: 16px`), inverting colors.
 */
export default function Button({
  children,
  href,
  variant = 'primary',
  fullWidth = false,
  fullWidthOnMobile = false,
  disabled = false,
  type = 'button',
  className = '',
  onClick,
  ...props
}) {
  const isPrimary = variant === 'primary';

  const baseBg = isPrimary ? 'bg-accent' : 'bg-accent-soft';
  const swapBg = isPrimary ? 'bg-accent-soft' : 'bg-accent';
  const labelColor = isPrimary
    ? 'text-accent-soft group-hover:text-accent'
    : 'text-accent group-hover:text-accent-soft';

  const widthClasses = fullWidth
    ? 'w-full'
    : fullWidthOnMobile
      ? 'w-full tablet:w-fit'
      : 'w-fit';

  const rootClasses = [
    'group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-[var(--radius-button)]',
    'font-sans text-[14px] font-medium uppercase leading-[1.6] tracking-[-0.02em] whitespace-nowrap select-none',
    'pl-7 pr-4 py-2 hover:pl-4 hover:pr-7 btn-ref-padding',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
    disabled ? 'cursor-not-allowed opacity-50 pointer-events-none' : 'cursor-pointer',
    widthClasses,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {/* Original background layer — collapses to a 4px right-side bar on hover and lifts above swap layer */}
      <span
        aria-hidden="true"
        className={`btn-ref-bar pointer-events-none absolute inset-0 z-0 rounded-[var(--radius-button)] group-hover:z-[2] group-hover:left-[calc(100%-20px)] group-hover:right-4 group-hover:top-3 group-hover:bottom-3 group-hover:rounded-[var(--radius-pill-bar)] ${baseBg}`}
      />
      {/* Left vertical 4px pill bar — expands to full button background on hover behind the right bar */}
      <span
        aria-hidden="true"
        className={`btn-ref-bar pointer-events-none absolute left-4 top-3 bottom-3 z-[1] w-1 rounded-[var(--radius-pill-bar)] group-hover:z-[1] group-hover:left-0 group-hover:right-0 group-hover:top-0 group-hover:bottom-0 group-hover:w-full group-hover:rounded-[var(--radius-button)] ${swapBg}`}
      />
      {/* Label */}
      <span className={`relative z-10 transition-colors duration-200 ${labelColor}`}>
        {children}
      </span>
    </>
  );

  if (href && !disabled) {
    const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');
    if (isExternal) {
      return (
        <a href={href} className={rootClasses} {...props}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={rootClasses} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={rootClasses}
      {...props}
    >
      {content}
    </button>
  );
}
