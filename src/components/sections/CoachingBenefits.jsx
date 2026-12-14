import Section from '@/components/ui/Section';
import Eyebrow from '@/components/ui/Eyebrow';
import BenefitsCoachVideo from '@/components/sections/BenefitsCoachVideo';
import { siteConfig } from '@/config/site';
import { mediaAssets } from '@/config/media';

function BenefitCard({ item }) {
  const isDark = item.tone === 'dark';

  return (
    <article
      className={[
        'flex flex-col gap-3 rounded-[8px] p-5 lg:min-h-[192px] desktop:min-h-[212px] desktop:gap-4 desktop:p-6',
        isDark
          ? 'bg-surface-dark text-ink-on-dark'
          : 'bg-surface-warm text-ink',
      ].join(' ')}
    >
      <h3
        className={[
          'font-display text-[22px] font-bold uppercase leading-[1.2] tracking-[-0.02em] tablet:text-[24px] desktop:text-[30px]',
          isDark ? 'text-ink-on-dark' : 'text-ink',
        ].join(' ')}
      >
        {item.title}
      </h3>
      <p
        className={[
          'text-pretty font-sans text-[14px] font-normal leading-[1.45] tracking-[-0.02em] desktop:text-[16px]',
          isDark ? 'text-ink-on-dark/90' : 'text-ink/90',
        ].join(' ')}
      >
        {item.description}
      </p>
    </article>
  );
}

/**
 * Coaching Benefits / Why Work With Joel Section (`#benefits`)
 *
 * Recreates the reference `#process` visual composition:
 * - Warm off-white (`#eff0e9`) outer section with centered Oswald uppercase display headline.
 * - Centered white rounded container (`max-w-[1080px]`, `rounded-[16px]`) behind the composition.
 * - On desktop (`>=1024px`), a 3-column layout with Joel's portrait video (`coach-joel-benefits.mp4`)
 *   protruding subtly above the white container, flanked by two stacked alternating dark-teal
 *   (`#364e4f`) and warm-neutral (`#e8e2df`) benefit cards on each side.
 * - On tablet (`768px–1023px`), the portrait video anchors the top above a balanced 2×2 card grid.
 * - On mobile (`<768px`), single-column reading order (`Card 1 → Card 2 → Video → Card 3 → Card 4`)
 *   matching the reference mobile rhythm without duplicate video elements.
 */
export default function CoachingBenefits() {
  const { benefits } = siteConfig;
  const benefitsVideo = mediaAssets.videos[mediaAssets.coach.benefitsVideo];
  const [card1, card2, card3, card4] = benefits.items;

  return (
    <Section
      id="benefits"
      surface="light"
      containerSize="default"
      className="scroll-mt-4"
    >
      <div className="flex flex-col items-center gap-10 tablet:gap-14 desktop:gap-20">
        {/* Centered Editorial Headline */}
        <header className="mx-auto flex max-w-[768px] flex-col items-center gap-3 text-center">
          <Eyebrow tone="muted">{benefits.eyebrow}</Eyebrow>
          <h2 className="text-balance font-display text-[36px] font-bold uppercase leading-none tracking-[-0.04em] text-ink tablet:text-[58px] desktop:text-[64px]">
            {benefits.heading}
          </h2>
        </header>

        {/* White Rounded Backdrop + 3-Column / Tablet 2×2 / Mobile Stacked Composition */}
        <div className="relative mx-auto w-full max-w-[1080px]">
          {/* White rounded surface: full-height on mobile/tablet; starts below top on desktop so only the central portrait video rises cleanly above it */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 top-0 rounded-[16px] bg-surface lg:top-12 desktop:top-14"
          />

          <div className="relative z-10 flex flex-col gap-4 p-4 sm:p-6 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-[minmax(0,1fr)_316px_minmax(0,1fr)] lg:items-end lg:gap-6 lg:px-6 lg:pb-6 lg:pt-0 desktop:grid-cols-[minmax(0,1fr)_364px_minmax(0,1fr)] desktop:gap-8 desktop:px-8 desktop:pb-8">
            {/* Left Column (Cards 1 & 2) */}
            <div className="flex flex-col gap-4 md:contents lg:flex lg:flex-col lg:gap-5 lg:pt-[72px] desktop:gap-6 desktop:pt-[88px]">
              <BenefitCard item={card1} />
              <BenefitCard item={card2} />
            </div>

            {/* Central Portrait Coach Video */}
            <div className="mx-auto w-full max-w-[340px] md:order-first md:col-span-2 md:max-w-[320px] lg:order-none lg:col-span-1 lg:max-w-none">
              <BenefitsCoachVideo video={benefitsVideo} />
            </div>

            {/* Right Column (Cards 3 & 4) */}
            <div className="flex flex-col gap-4 md:contents lg:flex lg:flex-col lg:gap-5 lg:pt-[72px] desktop:gap-6 desktop:pt-[88px]">
              <BenefitCard item={card3} />
              <BenefitCard item={card4} />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
