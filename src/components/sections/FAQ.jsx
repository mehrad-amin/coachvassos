import Section from '@/components/ui/Section';
import Eyebrow from '@/components/ui/Eyebrow';
import Button from '@/components/ui/Button';
import FAQAccordion from '@/components/sections/FAQAccordion';
import { faqContent, faqs } from '@/data/faqs';

/**
 * Frequently Asked Questions Section (`#faq`)
 *
 * Recreates the Framer reference `#faq` visual composition on the warm off-white
 * (`#eff0e9`) surface immediately below the dark slate-teal `#results` section:
 * - Centered narrow editorial column (`max-w-[680px]`) matching the reference's
 *   focused single-column rhythm and generous vertical whitespace.
 * - Uppercase Oswald 700 display heading above pure-white (`#ffffff`) rounded
 *   accordion cards (`16px` radius, `16px` desktop gap) with the first question
 *   open by default.
 * - Centered `"Still have questions?"` closing prompt with secondary CTA linking
 *   to `/#contact` (activates in Phase 12).
 * - Server Component wrapper delegating only interactive accordion state to
 *   `FAQAccordion.jsx`.
 */
export default function FAQ({ content = faqContent, items = faqs }) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <Section
      id="faq"
      surface="light"
      containerSize="default"
      className="scroll-mt-6 tablet:scroll-mt-8"
    >
      <div className="mx-auto flex w-full max-w-[680px] flex-col items-center gap-10 tablet:gap-14 desktop:gap-16">
        {/* Centered Editorial Heading */}
        <div className="flex flex-col items-center gap-3 text-center tablet:gap-4">
          {content.eyebrow ? (
            <Eyebrow tone="muted">{content.eyebrow}</Eyebrow>
          ) : null}
          <h2 className="text-balance font-display text-[36px] font-bold uppercase leading-none tracking-[-0.04em] text-ink tablet:text-[58px] desktop:text-[64px]">
            {content.heading}
          </h2>
          {content.description ? (
            <p className="max-w-[540px] text-pretty font-sans text-[15px] font-normal leading-[1.5] tracking-[-0.02em] text-ink-secondary tablet:text-[16px] desktop:text-[18px]">
              {content.description}
            </p>
          ) : null}
        </div>

        {/* Interactive White-Card Accordion Stack */}
        <FAQAccordion items={items} />

        {/* Closing Prompt & Secondary CTA (matching reference "Still have questions?") */}
        {content.closingCta ? (
          <div className="flex w-full flex-col items-center gap-4 pt-2 text-center tablet:gap-5 tablet:pt-4">
            <h3 className="text-balance font-display text-[28px] font-bold uppercase leading-[1.08] tracking-[-0.03em] text-ink tablet:text-[38px] desktop:text-[44px]">
              {content.closingCta.heading}
            </h3>
            {content.closingCta.description ? (
              <p className="max-w-[460px] text-pretty font-sans text-[14px] font-normal leading-[1.5] tracking-[-0.02em] text-ink-secondary tablet:text-[16px]">
                {content.closingCta.description}
              </p>
            ) : null}
            <div className="w-full pt-1 tablet:w-fit">
              <Button
                href={content.closingCta.buttonHref}
                variant="secondary"
                fullWidthOnMobile
              >
                {content.closingCta.buttonLabel}
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
