import Section from '@/components/ui/Section';
import Eyebrow from '@/components/ui/Eyebrow';
import { resultsContent, transformations } from '@/data/results';

/**
 * Results & Transformations Section (`#results`)
 *
 * Recreates the Framer reference's dark slate-teal (`#364e4f`) editorial
 * alternating-row transformation showcase:
 * - Desktop (`>=1024px`): Alternating `TEXT | IMAGE` → `IMAGE | TEXT` → `TEXT | IMAGE`
 *   composition with prominent natural-ratio before/after imagery and generous
 *   editorial spacing.
 * - Mobile & Tablet (`<1024px`): Clean vertical stack following logical reading order
 *   (Image → Transformation label → Heading → Description → Verified metrics → Quote).
 * - Uses the three supplied pre-combined comparison images accurately without
 *   aggressive cropping or draggable comparison sliders.
 * - Clearly distinguishes Joel Vassos's personal transformation (Row 2) from client
 *   transformations (Row 1 & Row 3).
 * - Pure Server Component (zero client-side JS, full reduced-motion safety by default).
 */
export default function Results({
  content = resultsContent,
  items = transformations,
}) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <Section
      id="results"
      surface="dark"
      containerSize="default"
      className="scroll-mt-6 tablet:scroll-mt-8"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col gap-5 tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-12">
        <div className="max-w-[760px]">
          {content.eyebrow ? (
            <Eyebrow tone="onDark">{content.eyebrow}</Eyebrow>
          ) : null}
          <h2 className="mt-3 text-balance font-display text-[36px] font-bold uppercase leading-none tracking-[-0.04em] text-ink-on-dark tablet:text-[58px] desktop:text-[64px]">
            {content.heading}
          </h2>
        </div>

        {content.description ? (
          <p className="max-w-[440px] text-pretty font-sans text-[15px] font-normal leading-[1.5] tracking-[-0.02em] text-ink-on-dark/80 tablet:text-[16px] desktop:text-[18px]">
            {content.description}
          </p>
        ) : null}
      </div>

      {/* Alternating Editorial Transformation Rows */}
      <div className="mt-12 flex flex-col gap-14 tablet:mt-16 tablet:gap-20 desktop:mt-20 desktop:gap-28">
        {items.map((item, index) => {
          const isImageLeftDesktop = item.desktopLayout === 'image-left';
          const isCoachPersonal = item.type === 'coach';

          return (
            <article
              key={item.id}
              aria-labelledby={`result-heading-${item.id}`}
              className={[
                'grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 desktop:gap-16',
                index > 0
                  ? 'border-t border-ink-on-dark/12 pt-14 tablet:pt-20 desktop:pt-28'
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {/* Image Column — First in DOM for clean mobile/tablet reading order */}
              <div
                className={[
                  'w-full lg:col-span-7',
                  isImageLeftDesktop
                    ? 'lg:order-1 lg:flex lg:justify-start'
                    : 'lg:order-2 lg:flex lg:justify-end',
                ].join(' ')}
              >
                <figure
                  className={[
                    'relative w-full overflow-hidden rounded-[16px] border border-ink-on-dark/15 bg-ink/40',
                    item.imageMaxWidthClass || 'max-w-[620px]',
                    'mx-auto lg:mx-0',
                  ].join(' ')}
                >
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />

                  {/* Subtle Before / After Corner Markers */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 tablet:inset-x-4 tablet:bottom-4"
                  >
                    <span className="rounded-[6px] bg-ink-deep/75 px-2.5 py-1 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.08em] text-ink-on-dark backdrop-blur-[2px]">
                      Before
                    </span>
                    <span className="rounded-[6px] bg-ink-deep/75 px-2.5 py-1 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.08em] text-ink-on-dark backdrop-blur-[2px]">
                      After
                    </span>
                  </div>
                </figure>
              </div>

              {/* Text & Details Column — Second in DOM, alternates left/right on desktop */}
              <div
                className={[
                  'flex flex-col items-start gap-5 lg:col-span-5 desktop:gap-6',
                  isImageLeftDesktop ? 'lg:order-2' : 'lg:order-1',
                ].join(' ')}
              >
                {/* Row Label — Coach's personal transformation visually distinguished from clients */}
                {isCoachPersonal ? (
                  <div className="inline-flex items-center gap-2.5 rounded-[8px] border border-ink-on-dark/25 bg-background/12 px-3 py-1.5">
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-1 shrink-0 rounded-[var(--radius-pill-bar)] bg-accent-soft"
                    />
                    <span className="font-mono text-[12px] font-medium uppercase leading-[1.3] tracking-[0.06em] text-ink-on-dark">
                      {item.label}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-4 w-1 shrink-0 rounded-[var(--radius-pill-bar)] bg-accent-soft"
                    />
                    <span className="font-mono text-[12px] font-medium uppercase leading-[1.4] tracking-[0.06em] text-ink-on-dark/80">
                      {item.label}
                    </span>
                  </div>
                )}

                {/* Transformation Heading */}
                <h3
                  id={`result-heading-${item.id}`}
                  className="text-balance font-display text-[30px] font-bold uppercase leading-[1.06] tracking-[-0.03em] text-ink-on-dark tablet:text-[40px] desktop:text-[48px]"
                >
                  {item.heading}
                </h3>

                {/* Supporting Description */}
                <p className="max-w-[480px] text-pretty font-sans text-[15px] font-normal leading-[1.55] tracking-[-0.015em] text-ink-on-dark/85 tablet:text-[16px] desktop:text-[18px]">
                  {item.description}
                </p>

                {/* Verified Metrics (only when verified metrics exist) */}
                {item.metrics && item.metrics.length > 0 ? (
                  <ul
                    aria-label="Verified transformation details"
                    className="flex flex-wrap gap-2.5 pt-1"
                  >
                    {item.metrics.map((metric) => (
                      <li
                        key={metric}
                        className="rounded-[8px] border border-ink-on-dark/15 bg-ink/45 px-3.5 py-2 font-mono text-[12px] font-normal uppercase leading-none tracking-[0.05em] text-ink-on-dark tabular-nums tablet:text-[13px]"
                      >
                        {metric}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {/* Authentic Client Quotation (only when verified verbatim quote is available) */}
                {item.quote ? (
                  <figure className="mt-1 w-full max-w-[480px] border-l-2 border-accent-soft/70 pl-4 tablet:pl-5">
                    <blockquote className="text-pretty font-sans text-[15px] font-normal italic leading-[1.5] tracking-[-0.01em] text-ink-on-dark/95 desktop:text-[17px]">
                      &ldquo;{item.quote.text}&rdquo;
                    </blockquote>
                    <figcaption className="mt-2 font-mono text-[12px] uppercase leading-[1.4] tracking-[0.05em] text-ink-on-dark/70">
                      {item.quote.attribution}
                    </figcaption>
                  </figure>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
