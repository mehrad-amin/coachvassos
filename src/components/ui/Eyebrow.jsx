/**
 * Uppercase Eyebrow / Label primitive matching `.framer-styles-preset-1i4zysu`.
 *
 * Reference spec: Geist 500, 14px, line-height 1.6em, letter-spacing -0.02em, uppercase.
 */
export default function Eyebrow({
  children,
  tone = 'default',
  className = '',
  as: Component = 'p',
}) {
  const toneClass =
    tone === 'onDark'
      ? 'text-ink-on-dark/80'
      : tone === 'muted'
        ? 'text-ink-secondary'
        : 'text-ink';

  return (
    <Component
      className={`font-sans text-[14px] font-medium uppercase leading-[1.6] tracking-[-0.02em] ${toneClass} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
