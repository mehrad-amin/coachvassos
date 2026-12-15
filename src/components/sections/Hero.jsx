import Button from '@/components/ui/Button';
import HeroBackgroundVideo from '@/components/sections/HeroBackgroundVideo';
import { mediaAssets } from '@/config/media';
import { siteConfig } from '@/config/site';

/**
 * Homepage Hero Section — Faithful to https://trainer-sgs.framer.website/
 *
 * Composition:
 * - Full-viewport dark editorial banner (`min-h-dvh`) with full-bleed responsive
 *   coach training video (landscape desktop >=810px, portrait mobile <810px),
 *   instant SSR <picture> poster fallback for fast LCP / zero CLS / reduced-motion,
 *   and calibrated dark scrims to balance bright gym skylights for text contrast.
 * - Top indented credentials/positioning eyebrow below the floating pill Header.
 * - Middle editorial row (stacked on <=809.98px; 3-column on >=810px):
 *   Left: lead-in + bold Oswald uppercase H1 offer headline
 *   Center (right-aligned on mobile): stacked ©20 / 26 year stamp
 *   Right: concise value proposition + primary CTA button
 * - Bottom edge-to-edge Oswald display wordmark (`JOEL VASSOS`).
 */
export default function Hero({
  hero = siteConfig.hero,
  desktopVideo = mediaAssets.videos[mediaAssets.coach.heroDesktopVideo],
  mobileVideo = mediaAssets.videos[mediaAssets.coach.heroMobileVideo],
}) {
  return (
    <section
      aria-label={`${siteConfig.coach.fullName} — ${siteConfig.coach.title}`}
      className="relative flex min-h-dvh w-full flex-col justify-end overflow-hidden bg-ink-deep text-ink-on-dark"
    >
      {/* Full-bleed Responsive Background Media Layer */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Immediate SSR Poster Fallback (also serves prefers-reduced-motion with zero video fetch) */}
        <picture>
          <source media="(min-width: 810px)" srcSet={desktopVideo.poster} />
          <img
            src={mobileVideo.poster}
            alt=""
            aria-hidden="true"
            width={mobileVideo.width}
            height={mobileVideo.height}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[32%_35%] tablet:object-[50%_26%]"
          />
        </picture>

        {/* Single-source Progressive-Enhancement Video Layer */}
        <HeroBackgroundVideo
          desktopVideo={desktopVideo}
          mobileVideo={mobileVideo}
        />

        {/* Calibrated Scrims: tame overhead gym skylights while preserving Joel's clarity */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-ink-deep/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink-deep/55 via-ink-deep/15 to-ink-deep/75"
        />
        <div
          aria-hidden="true"
          className="hidden tablet:block absolute inset-0 bg-gradient-to-r from-ink-deep/45 via-transparent to-ink-deep/45"
        />
      </div>

      {/* Foreground Editorial Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end gap-10 px-4 pt-[76px] pb-8 tablet:gap-14 tablet:px-10 tablet:pt-[140px] tablet:pb-10 desktop:gap-[72px] desktop:pt-[152px] desktop:pb-10">
        {/* Top Positioning Eyebrow (upper-left negative space on <810px; indented on >=810px) */}
        <div className="mb-auto w-full pl-0 tablet:mb-0 tablet:pl-[140px] desktop:pl-[200px]">
          <p className="max-w-[300px] tablet:max-w-[340px] font-sans text-[15px] tablet:text-[18px] desktop:text-[20px] font-normal leading-[1.4] tracking-[-0.02em] text-ink-on-dark/95">
            {hero.eyebrowLines.map((line, index) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>

        {/* Middle Editorial Row: Left Offer | Center Year Stamp | Right Value Prop & CTA */}
        <div className="flex w-full flex-col gap-6 tablet:grid tablet:grid-cols-[minmax(0,340px)_auto_minmax(0,340px)] tablet:items-end tablet:justify-between tablet:gap-8">
          {/* Left Column: Lead-in + Primary H1 Offer */}
          <div className="flex max-w-[340px] flex-col gap-1">
            <p className="font-sans text-[16px] desktop:text-[20px] font-semibold leading-[1.4] tracking-[-0.02em] text-ink-on-dark">
              {hero.leadIn}
            </p>
            <h1 className="font-display text-[28px] tablet:text-[34px] desktop:text-[40px] font-bold uppercase leading-[1.15] tracking-[-0.02em] text-ink-on-dark">
              {hero.headline}
            </h1>
          </div>

          {/* Center Column (Right-Aligned on Mobile): Iconic ©20 / 26 Editorial Stamp */}
          <div
            aria-hidden="true"
            className="flex items-start justify-end self-end tablet:self-end tablet:justify-center"
          >
            <span className="font-display text-[36px] tablet:text-[52px] desktop:text-[64px] font-bold uppercase leading-none tracking-[-0.04em] text-ink-on-dark">
              ©
            </span>
            <span className="flex flex-col text-right font-display text-[36px] tablet:text-[52px] desktop:text-[64px] font-bold uppercase leading-none tracking-[-0.04em] text-ink-on-dark">
              <span>{hero.yearTop}</span>
              <span>{hero.yearBottom}</span>
            </span>
          </div>

          {/* Right Column: Value Proposition + Primary CTA */}
          <div className="flex w-full max-w-[340px] flex-col items-start gap-6 desktop:gap-8">
            <p className="font-sans text-[16px] desktop:text-[20px] font-normal leading-[1.4] tracking-[-0.02em] text-ink-on-dark/95">
              {hero.description}
            </p>
            <Button
              href={hero.primaryCta.href}
              variant="primary"
              fullWidthOnMobile
            >
              {hero.primaryCta.label}
            </Button>
          </div>
        </div>

        {/* Bottom Edge-to-Edge Coach Identity Display Wordmark */}
        <div className="w-full overflow-hidden">
          <p
            aria-hidden="true"
            className="w-full whitespace-nowrap font-display text-[clamp(4.15rem,18.9vw,17.25rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-ink-on-dark select-none"
          >
            {hero.displayWordmark}
          </p>
        </div>
      </div>
    </section>
  );
}
