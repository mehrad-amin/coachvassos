import Section from '@/components/ui/Section';
import Eyebrow from '@/components/ui/Eyebrow';
import { siteConfig } from '@/config/site';

/**
 * Personalized Client Testimonials / Feedback Section (`#testimonials`)
 *
 * Adapted from the reference editorial language for Joel Vassos:
 * - Deep slate-teal (`#364e4f`, `surface="dark"`) flat color cut directly below
 *   the warm stone (`#eff0e9`) `#about` section, echoing the reference's signature
 *   surface transition.
 * - Prominent warm-stone (`#eff0e9`) featured testimonial block highlighting
 *   confidence and independence in `Oswald 700` display typography.
 * - Balanced 3-column supporting grid on deep charcoal-tinted surfaces (`bg-ink/45`)
 *   with a subtle stacked direct-message treatment for multi-message client threads.
 * - Zero fabricated names, avatars, star ratings, or aggregate statistics.
 * - Pure Server Component (zero client-side JS, full reduced-motion safety by default).
 */
function QuoteMarkIcon({ className = '' }) {
  return (
    <svg
      width="24"
      height="18"
      viewBox="0 0 24 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M9.6 0L6.2 9.4H10.4V18H0.8V10.1L5.2 0H9.6ZM23.2 0L19.8 9.4H24V18H14.4V10.1L18.8 0H23.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Testimonials({
  testimonials = siteConfig.testimonials,
}) {
  if (!testimonials) {
    return null;
  }

  const { eyebrow, heading, description, footnote, featured, supporting = [] } =
    testimonials;

  return (
    <Section
      id="testimonials"
      surface="dark"
      containerSize="default"
      className="scroll-mt-4"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col gap-5 tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-12">
        <div className="max-w-[720px]">
          {eyebrow ? <Eyebrow tone="onDark">{eyebrow}</Eyebrow> : null}
          <h2 className="mt-3 font-display text-[36px] tablet:text-[58px] desktop:text-[64px] font-bold uppercase leading-none tracking-[-0.04em] text-ink-on-dark text-balance">
            {heading}
          </h2>
        </div>

        {description ? (
          <p className="max-w-[460px] font-sans text-[15px] tablet:text-[16px] desktop:text-[18px] font-normal leading-[1.5] tracking-[-0.02em] text-ink-on-dark/80 text-pretty">
            {description}
          </p>
        ) : null}
      </div>

      {/* Featured Client Testimonial */}
      {featured ? (
        <figure className="mt-10 tablet:mt-14 desktop:mt-16 rounded-[16px] bg-background p-6 tablet:p-10 desktop:p-14 text-ink">
          <div className="grid grid-cols-1 gap-8 tablet:grid-cols-[minmax(0,1fr)_230px] desktop:grid-cols-[minmax(0,1fr)_280px] tablet:gap-10 desktop:gap-14">
            {/* Editorial Display Quote */}
            <div className="flex flex-col items-start">
              <QuoteMarkIcon className="h-[16px] w-[22px] text-ink/85 desktop:h-[18px] desktop:w-[24px]" />

              <blockquote className="mt-5 flex flex-col gap-4">
                {featured.messages.map((message, index) => (
                  <p
                    key={message}
                    className={[
                      'font-display font-bold uppercase leading-[1.2] tracking-[-0.02em] text-pretty',
                      index === 0
                        ? 'text-[22px] tablet:text-[26px] desktop:text-[32px] text-ink'
                        : 'text-[20px] tablet:text-[23px] desktop:text-[28px] text-ink/85',
                    ].join(' ')}
                  >
                    {index === 0 ? `“${message}` : `${message}”`}
                  </p>
                ))}
              </blockquote>
            </div>

            {/* Theme & Anonymous Attribution Rail */}
            <div className="flex flex-col justify-between gap-6 border-t border-ink/15 pt-6 tablet:border-t-0 tablet:border-l tablet:pt-0 tablet:pl-8 desktop:pl-10">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1 h-5 w-1 shrink-0 rounded-[var(--radius-pill-bar)] bg-accent"
                />
                <div>
                  <p className="font-mono text-[12px] uppercase leading-[1.4] tracking-[0.04em] text-ink-secondary">
                    {featured.badge}
                  </p>
                  <h3 className="mt-1 font-display text-[18px] desktop:text-[20px] font-bold uppercase leading-[1.2] tracking-[-0.02em] text-ink">
                    {featured.theme}
                  </h3>
                </div>
              </div>

              <figcaption className="flex flex-col gap-0.5">
                <span className="font-sans text-[15px] desktop:text-[16px] font-semibold leading-[1.4] tracking-[-0.02em] text-ink">
                  {featured.attribution}
                </span>
                <span className="font-mono text-[12px] leading-[1.4] text-ink-secondary">
                  {featured.context}
                </span>
              </figcaption>
            </div>
          </div>
        </figure>
      ) : null}

      {/* Supporting Client Testimonials Grid */}
      {supporting.length > 0 ? (
        <div className="mt-5 desktop:mt-6 grid grid-cols-1 gap-5 tablet:grid-cols-3 desktop:gap-6">
          {supporting.map((item) => {
            const isThread = item.messages.length > 1;

            return (
              <figure
                key={item.id}
                className="flex h-full flex-col justify-between gap-8 rounded-[16px] border border-ink-on-dark/12 bg-ink/45 p-6 desktop:p-8 text-ink-on-dark"
              >
                <div>
                  {/* Theme Label */}
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-1 shrink-0 rounded-[var(--radius-pill-bar)] bg-accent-soft"
                    />
                    <h3 className="font-mono text-[12px] uppercase leading-[1.4] tracking-[0.04em] text-ink-on-dark/80">
                      {item.theme}
                    </h3>
                  </div>

                  {/* Quote or Stacked Direct Messages */}
                  <blockquote
                    className={
                      isThread
                        ? 'mt-5 flex flex-col gap-2.5'
                        : 'mt-5 flex flex-col gap-3'
                    }
                  >
                    {isThread
                      ? item.messages.map((message) => (
                          <p
                            key={message}
                            className="rounded-r-[10px] border-l-2 border-accent-soft/45 bg-ink-on-dark/[0.04] py-2 pl-3.5 pr-3 font-sans text-[14px] desktop:text-[15px] font-normal leading-[1.48] tracking-[-0.015em] text-ink-on-dark/95 text-pretty"
                          >
                            &ldquo;{message}&rdquo;
                          </p>
                        ))
                      : item.messages.map((message) => (
                          <p
                            key={message}
                            className="font-sans text-[15px] desktop:text-[17px] font-normal leading-[1.55] tracking-[-0.015em] text-ink-on-dark/95 text-pretty"
                          >
                            &ldquo;{message}&rdquo;
                          </p>
                        ))}
                  </blockquote>
                </div>

                {/* Anonymous Attribution Footer */}
                <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-ink-on-dark/12 pt-4">
                  <span className="font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.02em] text-ink-on-dark">
                    {item.attribution}
                  </span>
                  <span className="font-mono text-[12px] leading-[1.4] text-ink-on-dark/65">
                    {item.context}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      ) : null}

      {/* Authentic Context Footnote */}
      {footnote ? (
        <p className="mt-6 font-sans text-[13px] desktop:text-[14px] font-normal leading-[1.5] tracking-[-0.01em] text-ink-on-dark/70">
          {footnote}
        </p>
      ) : null}
    </Section>
  );
}
