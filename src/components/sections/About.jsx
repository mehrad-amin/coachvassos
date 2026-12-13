import Section from '@/components/ui/Section';
import CoachSignature from '@/components/sections/CoachSignature';
import { mediaAssets } from '@/config/media';
import { siteConfig } from '@/config/site';

/**
 * Personalized Coach Bio / About Section (`#about`)
 *
 * Adapted from the reference `#author` visual language for Joel Vassos:
 * - Warm stone (`#eff0e9`) surface transitioning cleanly from the white ticker.
 * - Desktop & Tablet (`>=810px`): 2-column horizontal layout — authentic coach
 *   portrait on the left, structured identity & coaching philosophy on the right.
 * - Mobile & `768px` (`<=809.98px`): vertical stack — text column first (`order-1`),
 *   authentic portrait second (`order-2`) for immediate narrative clarity.
 * - Personalized animated `Joel Vassos` signature-style brand treatment drawn once
 *   on viewport entry (with static `prefers-reduced-motion` fallback).
 * - Content is driven by `siteConfig.about` and `mediaAssets.coach.aboutPortrait`
 *   for easy client editing and template reuse.
 */
export default function About({
  about = siteConfig.about,
  portrait = mediaAssets.coach.aboutPortrait,
}) {
  if (!about) {
    return null;
  }

  return (
    <Section
      id="about"
      surface="light"
      containerSize="default"
      className="scroll-mt-4"
    >
      <div className="flex flex-col items-center gap-12 tablet:flex-row tablet:items-center tablet:gap-12 desktop:gap-20">
        {/* Coach Portrait Column (Second on <=809.98px, Left on >=810px) */}
        {portrait ? (
          <figure className="order-2 w-full tablet:order-1 tablet:flex-1">
            <div className="aspect-[1200/1144] w-full overflow-hidden rounded-[16px] bg-surface-warm">
              <img
                src={portrait.src}
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: portrait.objectPosition || 'center' }}
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        ) : null}

        {/* Coach Identity & Philosophy Column (First on <=809.98px, Right on >=810px) */}
        <div className="order-1 flex w-full max-w-[600px] flex-col items-start text-left tablet:order-2 tablet:flex-1">
          <h2 className="font-display text-[36px] tablet:text-[58px] desktop:text-[64px] font-bold uppercase leading-none tracking-[-0.04em] text-ink">
            {about.heading}
          </h2>

          <CoachSignature
            name={about.signatureName}
            className="mt-6 desktop:mt-10"
          />

          <div className="mt-3 flex flex-col gap-1">
            <h3 className="font-display text-[20px] tablet:text-[22px] desktop:text-[26px] font-bold uppercase leading-[1.2] tracking-[-0.02em] text-ink">
              {about.coachName}
            </h3>
            <p className="font-sans text-[16px] desktop:text-[20px] font-normal leading-[1.4] tracking-[-0.02em] text-ink-secondary">
              {about.subtitle}
            </p>
          </div>

          <p className="mt-7 desktop:mt-8 font-sans text-[16px] desktop:text-[20px] font-semibold leading-[1.4] tracking-[-0.02em] text-ink">
            {about.lead}
          </p>

          <div className="mt-4 flex flex-col gap-5">
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="font-sans text-[16px] desktop:text-[20px] font-normal leading-[1.45] tracking-[-0.02em] text-ink text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
