import Section from '@/components/ui/Section';
import Eyebrow from '@/components/ui/Eyebrow';
import ProgramsCarousel from '@/components/sections/ProgramsCarousel';
import { programs, programsSectionContent } from '@/data/programs';
import { mediaAssets } from '@/config/media';

/**
 * Personalized Programs & Coaching Packages Section (`#programs`)
 *
 * Single-page coaching service selector inspired by https://trainer-sgs.framer.website/#programs:
 * - Dark slate-teal (`#364e4f`, `surface="dark"`) editorial surface with
 *   warm off-white (`#eff0e9`) Oswald display typography & Geist body copy.
 * - Clean subtle top seam (`border-t border-ink-on-dark/12`) separating it from
 *   `#testimonials` directly above.
 * - All coaching offers, durations/session packs, and provisional AUD (`A$`)
 *   prices are sourced centrally from `src/data/programs.js`.
 * - Authentic Joel Vassos media sourced from `src/config/media.js`.
 */
export default function Programs({
  services = programs,
  content = programsSectionContent,
  mediaByKey = mediaAssets.programs,
}) {
  if (!services || services.length === 0) {
    return null;
  }

  return (
    <Section
      id={content.id || 'programs'}
      surface="dark"
      containerSize="default"
      className="border-t border-ink-on-dark/12 scroll-mt-4"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col gap-5 tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-12">
        <div className="max-w-[680px]">
          {content.eyebrow ? (
            <Eyebrow tone="onDark">{content.eyebrow}</Eyebrow>
          ) : null}
          <h2 className="mt-3 font-display text-[36px] tablet:text-[58px] desktop:text-[64px] font-bold uppercase leading-none tracking-[-0.04em] text-ink-on-dark text-balance">
            {content.heading}
          </h2>
        </div>

        {content.description ? (
          <p className="max-w-[480px] font-sans text-[15px] tablet:text-[16px] desktop:text-[18px] font-normal leading-[1.5] tracking-[-0.02em] text-ink-on-dark/80 text-pretty">
            {content.description}
          </p>
        ) : null}
      </div>

      {/* Interactive Service Carousel & Package Pricing Selector */}
      <ProgramsCarousel
        services={services}
        mediaByKey={mediaByKey}
        content={content}
      />
    </Section>
  );
}
