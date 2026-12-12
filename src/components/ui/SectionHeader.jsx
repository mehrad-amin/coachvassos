import Eyebrow from './Eyebrow';

/**
 * Reusable Section Header combining Eyebrow, Reference Oswald H2, and optional description.
 *
 * Reference H2 spec (`.framer-styles-preset-1u56dlx`):
 * - Oswald 700, uppercase, line-height 1em, letter-spacing -0.04em
 * - Mobile (<=809.98px): 36px | Tablet (810–1439px): 58px | Desktop (>=1440px): 64px
 */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className = '',
}) {
  const isDark = tone === 'dark';
  const alignClass = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';
  const titleColor = isDark ? 'text-ink-on-dark' : 'text-ink';
  const bodyColor = isDark ? 'text-ink-on-dark/85' : 'text-ink-secondary';

  return (
    <div className={`flex flex-col gap-4 max-w-[768px] ${alignClass} ${className}`.trim()}>
      {eyebrow ? (
        <Eyebrow tone={isDark ? 'onDark' : 'muted'}>{eyebrow}</Eyebrow>
      ) : null}
      <h2
        className={`font-display text-[36px] tablet:text-[58px] desktop:text-[64px] font-bold uppercase leading-none tracking-[-0.04em] ${titleColor}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`font-sans text-[14px] tablet:text-[16px] desktop:text-[20px] font-normal leading-[1.4] tracking-[-0.02em] max-w-[600px] ${bodyColor}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
