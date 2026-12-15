import Section from '@/components/ui/Section';
import Eyebrow from '@/components/ui/Eyebrow';
import CoachingApplicationForm from './CoachingApplicationForm';
import { coachingApplicationConfig } from '@/config/forms';
import { siteConfig } from '@/config/site';

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="text-ink"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" />
    </svg>
  );
}

/**
 * Contact / 1:1 Online Coaching Application Section (`#contact`).
 *
 * Follows the Framer reference's surface-polarity framing:
 * - Hard horizontal cut from `#faq` (`#eff0e9`) to dark slate-teal (`#364e4f`)
 * - 2-column desktop split (sticky left editorial intro + application overview;
 *   right elevated warm-stone `#eff0e9` application card)
 * - Clean single-column vertical stack on tablet/mobile
 */
export default function Contact() {
  const { section } = coachingApplicationConfig;
  const instagram = siteConfig.social.find(
    (item) => item.id === 'instagram' && item.active && item.href
  );

  return (
    <Section
      id={section.id}
      surface="dark"
      containerSize="default"
      className="scroll-mt-6 tablet:scroll-mt-8"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:gap-12 desktop:grid-cols-[minmax(0,440px)_minmax(0,1fr)] desktop:gap-16">
        {/* Left Editorial Column (sticky on desktop) */}
        <div className="lg:sticky lg:top-24">
          <Eyebrow tone="onDark">{section.eyebrow}</Eyebrow>

          <h2 className="mt-4 font-display text-[36px] tablet:text-[58px] desktop:text-[64px] font-bold uppercase leading-none tracking-[-0.04em] text-ink-on-dark text-balance">
            {section.heading}
          </h2>

          <p className="mt-4 max-w-[460px] font-sans text-[16px] desktop:text-[20px] font-normal leading-[1.45] tracking-[-0.02em] text-ink-on-dark/85 text-pretty">
            {section.description}
          </p>

          {/* Application Overview Chips (echoing reference square icon chips) */}
          <div className="mt-8 border-t border-ink-on-dark/15 pt-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-on-dark/65">
              {section.overviewHeading}
            </p>
            <ol className="mt-4 space-y-4">
              {section.overviewItems.map((item) => (
                <li key={item.step} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-background font-mono text-[12px] font-medium text-ink">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-sans text-[15px] font-semibold leading-[1.35] tracking-[-0.015em] text-ink-on-dark">
                      {item.title}
                    </p>
                    <p className="mt-0.5 font-sans text-[13px] leading-[1.45] text-ink-on-dark/75 text-pretty">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Verified Coach Social Row */}
          {instagram ? (
            <div className="mt-8 border-t border-ink-on-dark/15 pt-6">
              <a
                href={instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3.5 rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-background transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none">
                  <InstagramIcon />
                </span>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.05em] text-ink-on-dark/65">
                    {section.socialPrompt}
                  </span>
                  <span className="font-sans text-[16px] font-medium text-ink-on-dark underline decoration-ink-on-dark/50 underline-offset-4 transition-colors group-hover:text-accent-soft group-hover:decoration-accent-soft">
                    {instagram.handle}
                  </span>
                </div>
              </a>
            </div>
          ) : null}
        </div>

        {/* Right Column — Elevated Warm-Stone Coaching Application Card */}
        <div>
          <CoachingApplicationForm />
        </div>
      </div>
    </Section>
  );
}
