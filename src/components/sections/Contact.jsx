import Section from '@/components/ui/Section';
import Eyebrow from '@/components/ui/Eyebrow';
import CoachingApplicationForm from './CoachingApplicationForm';
import { coachingApplicationConfig } from '@/config/forms';
import { siteConfig } from '@/config/site';

function MailIcon() {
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
        x="2"
        y="4"
        width="20"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 7L13.03 12.7C12.72 12.89 12.36 13 12 13C11.64 13 11.28 12.89 10.97 12.7L2 7"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MessageCircleIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="text-ink"
    >
      <path
        d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="text-ink"
    >
      <path
        d="M20 10C20 14.993 14.461 20.193 12.601 21.799C12.427 21.929 12.216 22 12 22C11.784 22 11.573 21.929 11.399 21.799C9.539 20.193 4 14.993 4 10A8 8 0 0 1 20 10Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="10"
        r="3"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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
 * Contact / 1:1 Online Coaching Application Section (`#contact`).
 *
 * Follows the Framer reference's surface-polarity framing:
 * - Hard horizontal cut from `#faq` (`#eff0e9`) to dark slate-teal (`#364e4f`)
 * - 2-column desktop split (sticky left editorial intro + coach contact-information
 *   panel + application overview; right elevated warm-stone `#eff0e9` application card)
 * - Clean single-column vertical stack on tablet/mobile
 *
 * Contact Details Policy:
 * - Email, WhatsApp, and city-level Location are temporary demo placeholders
 *   centralized in `siteConfig.contact` and intentionally rendered as non-clickable text.
 * - Instagram (`siteConfig.social`) is the only verified functional external link.
 */
export default function Contact() {
  const { section } = coachingApplicationConfig;
  const { contact } = siteConfig;
  const instagram = siteConfig.social.find(
    (item) => item.id === 'instagram' && item.active && item.href
  );

  const staticContactItems = [
    {
      id: 'email',
      label: 'Email',
      value: contact.email,
      Icon: MailIcon,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: contact.whatsapp,
      Icon: MessageCircleIcon,
    },
    {
      id: 'location',
      label: 'Location',
      value: contact.location,
      Icon: MapPinIcon,
    },
  ];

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

          {/* Coach Contact Information Panel (Framer-inspired square icon chips) */}
          <div
            data-testid="coach-contact-info"
            className="mt-8 border-t border-ink-on-dark/15 pt-7"
          >
            <h3 className="font-display text-[22px] tablet:text-[26px] font-bold uppercase leading-[1.1] tracking-[-0.02em] text-ink-on-dark">
              {contact.panelHeading}
            </h3>
            <p className="mt-2 max-w-[420px] font-sans text-[14px] leading-[1.45] tracking-[-0.015em] text-ink-on-dark/78 text-pretty">
              {contact.panelDescription}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {staticContactItems.map(({ id, label, value, Icon }) => (
                <li
                  key={id}
                  data-testid={`contact-item-${id}`}
                  className="flex items-center gap-3.5 rounded-[10px] border border-ink-on-dark/12 bg-ink/25 px-3.5 py-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-background">
                    <Icon />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.05em] text-ink-on-dark/65">
                      {label}
                    </span>
                    <span className="mt-0.5 block truncate font-sans text-[15px] font-medium leading-[1.35] tracking-[-0.015em] text-ink-on-dark">
                      {value}
                    </span>
                  </div>
                </li>
              ))}

              {instagram ? (
                <li data-testid="contact-item-instagram">
                  <a
                    href={instagram.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3.5 rounded-[10px] border border-ink-on-dark/15 bg-ink/35 px-3.5 py-3 transition-colors duration-200 hover:border-accent-soft/45 hover:bg-ink/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft motion-reduce:transition-none"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-background transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none">
                      <InstagramIcon />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.05em] text-ink-on-dark/65">
                        {instagram.label}
                      </span>
                      <span className="mt-0.5 block truncate font-sans text-[15px] font-medium leading-[1.35] tracking-[-0.015em] text-ink-on-dark underline decoration-ink-on-dark/50 underline-offset-4 transition-colors group-hover:text-accent-soft group-hover:decoration-accent-soft">
                        {instagram.handle}
                      </span>
                    </div>
                  </a>
                </li>
              ) : null}
            </ul>

            {contact.isPlaceholderDemo && contact.demoDisclosure ? (
              <p className="mt-3.5 font-mono text-[11px] leading-[1.45] tracking-[0.03em] text-ink-on-dark/60">
                {contact.demoDisclosure}
              </p>
            ) : null}
          </div>

          {/* Application Overview Chips */}
          <div className="mt-7 border-t border-ink-on-dark/15 pt-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-on-dark/65">
              {section.overviewHeading}
            </p>
            <ol className="mt-4 space-y-3.5">
              {section.overviewItems.map((item) => (
                <li key={item.step} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-background font-mono text-[11px] font-medium text-ink">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-sans text-[14px] font-semibold leading-[1.35] tracking-[-0.015em] text-ink-on-dark">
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
        </div>

        {/* Right Column — Elevated Warm-Stone Coaching Application Card */}
        <div>
          <CoachingApplicationForm />
        </div>
      </div>
    </Section>
  );
}
