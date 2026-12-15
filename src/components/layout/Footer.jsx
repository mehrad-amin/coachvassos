import Link from 'next/link';
import Container from '@/components/ui/Container';
import BackToTopButton from '@/components/layout/BackToTopButton';
import { siteConfig } from '@/config/site';

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="text-ink-on-dark"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" />
    </svg>
  );
}

/**
 * Global Site Footer (`<footer>`).
 *
 * Inspired by https://trainer-sgs.framer.website/ and adapted to Joel Vassos's
 * single-page fitness coaching website:
 * - Warm stone (`#eff0e9`) surface contrasting cleanly against `#contact` (`#364e4f`) above
 * - Coach identity (`Joel Vassos — Online Fitness Coach`) + concise coaching description
 * - Verified internal single-page anchor navigation (omits unbuilt legal routes)
 * - Verified Instagram link (`@coachvasso`) with Framer-inspired dark rounded-square badge
 * - Semantic reduced-motion-safe Back-to-Top button
 * - Full-width editorial `JOEL VASSOS` display wordmark bookending the Hero
 * - Distinct bottom copyright line (dynamic year) & mandatory Coach Rise studio credit
 */
export default function Footer({
  coach = siteConfig.coach,
  agency = siteConfig.agency,
  footer = siteConfig.footer,
  social = siteConfig.social,
}) {
  const currentYear = new Date().getFullYear();
  const instagram = social.find(
    (item) => item.id === 'instagram' && item.active && item.href
  );
  const hasVerifiedAgencyUrl =
    typeof agency.url === 'string' && /^https?:\/\//i.test(agency.url.trim());

  return (
    <footer className="w-full bg-background text-ink">
      <Container
        size="default"
        className="px-4 pt-12 pb-8 tablet:px-10 tablet:pt-16 tablet:pb-10 desktop:pt-20 desktop:pb-10"
      >
        {/* Upper Editorial Grid: Coach Identity & Description | Navigation | Follow & Back to Top */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)_auto] lg:items-start lg:gap-12 desktop:gap-20">
          {/* Coach Identity & Concise Description */}
          <div className="max-w-[440px]">
            <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-ink-secondary">
              {coach.title}
            </p>
            <h2 className="mt-2 font-display text-[32px] tablet:text-[40px] font-bold uppercase leading-[1.05] tracking-[-0.03em] text-ink">
              {coach.fullName}
            </h2>
            <p className="mt-4 font-sans text-[15px] desktop:text-[16px] font-normal leading-[1.55] tracking-[-0.015em] text-ink-secondary text-pretty">
              {footer.description}
            </p>
          </div>

          {/* Internal Single-Page Navigation */}
          <nav aria-label="Footer">
            <h3 className="font-sans text-[14px] desktop:text-[15px] font-normal uppercase leading-[1.4] tracking-[-0.02em] text-ink-secondary">
              {footer.navigationHeading}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-1 sm:max-w-[360px]">
              {footer.links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="inline-flex min-h-[40px] items-center rounded-[var(--radius-input)] py-1.5 font-sans text-[14px] font-medium uppercase leading-[1.5] tracking-[-0.02em] text-ink transition-colors duration-150 hover:text-ink-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Verified Social Profile & Back-to-Top Action */}
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end lg:flex-col lg:items-start">
            {instagram ? (
              <div>
                <h3 className="font-sans text-[14px] desktop:text-[15px] font-normal uppercase leading-[1.4] tracking-[-0.02em] text-ink-secondary">
                  {footer.socialHeading}
                </h3>
                <div className="mt-4">
                  <a
                    href={instagram.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] items-center gap-3 rounded-[var(--radius-button)] py-1 pr-2 font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.02em] text-ink transition-colors duration-150 hover:text-ink-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-button)] bg-ink transition-transform duration-150 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                      <InstagramIcon />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-[11px] font-mono uppercase tracking-[0.05em] text-ink-secondary">
                        {instagram.label}
                      </span>
                      <span className="text-[14px] font-medium text-ink transition-colors group-hover:text-ink-secondary">
                        {instagram.handle}
                      </span>
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            ) : null}

            <div>
              <BackToTopButton label={footer.backToTopLabel} />
            </div>
          </div>
        </div>

        {/* Full-Width Editorial Coach Wordmark (Bookends Hero, Reference-Inspired) */}
        <div className="mt-10 w-full overflow-hidden tablet:mt-14 desktop:mt-16">
          <p
            aria-hidden="true"
            className="w-full whitespace-nowrap font-display text-[clamp(3.75rem,18.2vw,16.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-ink select-none"
          >
            {coach.brandName}
          </p>
        </div>

        {/* Bottom Copyright & Independent Agency Credit Bar */}
        <div className="mt-6 flex flex-col gap-3 border-t border-ink/12 pt-6 tablet:mt-8 tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-6">
          <p className="font-sans text-[14px] font-normal leading-[1.5] tracking-[-0.015em] text-ink-secondary">
            © {currentYear} {coach.fullName}. All rights reserved.
          </p>

          {agency.showFooterCredit ? (
            <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[14px] font-normal leading-[1.5] tracking-[-0.015em] text-ink-secondary">
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-[3px] rounded-[var(--radius-pill-bar)] bg-accent"
              />
              <span>
                {agency.creditPrefix}{' '}
                {hasVerifiedAgencyUrl ? (
                  <a
                    href={agency.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-ink underline decoration-ink/35 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
                  >
                    {agency.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="font-semibold tracking-[-0.01em] text-ink">
                    {agency.name}
                  </span>
                )}
              </span>
            </p>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
