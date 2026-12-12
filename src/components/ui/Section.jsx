import Container from './Container';

/**
 * Semantic Section Wrapper matching Reference Surfaces & Responsive Padding.
 *
 * Reference verified section padding:
 * - Mobile (<=809.98px): 64px vertical, 16px horizontal (`py-16 px-4`)
 * - Tablet (810–1439.98px): 80px vertical, 40px horizontal (`tablet:py-20 tablet:px-10`)
 * - Desktop (>=1440px): 112px vertical, 40px horizontal (`desktop:py-28 desktop:px-10`)
 */
const SURFACE_MAP = {
  light: 'bg-background text-ink',
  white: 'bg-surface text-ink',
  dark: 'bg-surface-dark text-ink-on-dark',
  warm: 'bg-surface-warm text-ink',
};

export default function Section({
  children,
  id,
  surface = 'light',
  containerSize = 'default',
  padded = true,
  className = '',
  containerClassName = '',
}) {
  const surfaceClass = SURFACE_MAP[surface] || SURFACE_MAP.light;
  const paddingClass = padded
    ? 'px-4 py-16 tablet:px-10 tablet:py-20 desktop:py-28'
    : '';

  return (
    <section
      id={id}
      className={`w-full ${surfaceClass} ${paddingClass} ${className}`.trim()}
    >
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}
