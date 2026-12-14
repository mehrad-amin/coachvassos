import Section from '@/components/ui/Section';
import Eyebrow from '@/components/ui/Eyebrow';
import Button from '@/components/ui/Button';
import ProcessSteps from '@/components/sections/ProcessSteps';
import { processContent, processSteps } from '@/data/process';

/**
 * Coaching Process / How It Works Section (`#process`)
 *
 * Recreates the reference `#process` editorial composition on the warm off-white
 * (`#eff0e9`) surface with a subtle top divider below `#benefits`:
 * - Desktop (`>=1024px`): Balanced two-column layout with uppercase Oswald
 *   display headline, concise supporting copy, and primary CTA on the left;
 *   four interactive Step 1–4 selectors and dynamic step panel on the right.
 * - Tablet & Mobile (`<1024px`): Intentional vertical stack preserving reading
 *   order (headline → supporting copy → CTA → Step 1–4 tabs → step content).
 */
export default function Process() {
  return (
    <Section
      id="process"
      surface="light"
      containerSize="default"
      className="border-t border-ink/10 scroll-mt-6 tablet:scroll-mt-8"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 desktop:gap-20">
        {/* Left Column: Editorial Headline, Supporting Copy & Primary CTA */}
        <div className="flex flex-col items-start gap-5 tablet:gap-6">
          <div className="flex flex-col gap-3">
            <Eyebrow tone="muted">{processContent.eyebrow}</Eyebrow>
            <h2 className="max-w-[560px] text-balance font-display text-[36px] font-bold uppercase leading-none tracking-[-0.04em] text-ink tablet:text-[54px] desktop:text-[64px]">
              {processContent.heading}
            </h2>
          </div>

          <p className="max-w-[440px] text-pretty font-sans text-[15px] font-normal leading-[1.5] tracking-[-0.02em] text-ink-secondary desktop:text-[18px]">
            {processContent.description}
          </p>

          <div className="w-full pt-1 tablet:w-fit">
            <Button
              href={processContent.cta.href}
              variant="primary"
              fullWidthOnMobile
            >
              {processContent.cta.label}
            </Button>
          </div>
        </div>

        {/* Right Column: Four Interactive Step Selectors & Active Step Details */}
        <div className="w-full lg:pt-2">
          <ProcessSteps
            steps={processSteps}
            tablistLabel={processContent.tablistLabel}
          />
        </div>
      </div>
    </Section>
  );
}
