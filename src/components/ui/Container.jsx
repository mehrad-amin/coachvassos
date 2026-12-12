/**
 * Responsive Width Container matching Reference Max-Widths.
 *
 * Reference extracted widths:
 * - default: 1440px (main sections)
 * - wide: 1280px
 * - medium: 1080px
 * - narrow: 768px (FAQ / editorial / form wrappers)
 * - tight: 600px (copy columns)
 */
const WIDTH_MAP = {
  default: 'max-w-[1440px]',
  wide: 'max-w-[1280px]',
  medium: 'max-w-[1080px]',
  narrow: 'max-w-[768px]',
  tight: 'max-w-[600px]',
};

export default function Container({
  children,
  size = 'default',
  className = '',
  as: Component = 'div',
}) {
  const widthClass = WIDTH_MAP[size] || WIDTH_MAP.default;

  return (
    <Component className={`mx-auto w-full ${widthClass} ${className}`.trim()}>
      {children}
    </Component>
  );
}
