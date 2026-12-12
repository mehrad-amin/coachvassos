import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Eyebrow from '@/components/ui/Eyebrow';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import { siteConfig } from '@/config/site';

const COLOR_SWATCHES = [
  { name: 'Background', token: 'bg-background', hex: '#eff0e9' },
  { name: 'Surface', token: 'bg-surface', hex: '#ffffff' },
  { name: 'Surface Warm', token: 'bg-surface-warm', hex: '#e8e2df' },
  { name: 'Surface Dark', token: 'bg-surface-dark', hex: '#364e4f', dark: true },
  { name: 'Ink', token: 'bg-ink', hex: '#212727', dark: true },
  { name: 'Accent', token: 'bg-accent', hex: '#165ff8', dark: true },
  { name: 'Accent Soft', token: 'bg-accent-soft', hex: '#dae5f2' },
];

/**
 * Temporary Phase 2 Verification Preview — Design System & Shared Components.
 *
 * Intentionally minimal preview used to verify fonts (Oswald, Geist, Roboto Mono),
 * Tailwind CSS v4 @theme tokens, responsive breakpoints (810px / 1440px),
 * and foundational UI primitives before Phase 3 (Header & Navigation).
 */
export default function DesignSystemPreviewPage() {
  return (
    <main id="main-content">
      <Section surface="light" className="pt-20 tablet:pt-28 desktop:pt-32">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3 border-b border-border pb-6">
            <Eyebrow tone="muted">
              {siteConfig.agency.name} • Phase 2 Verification Preview
            </Eyebrow>
            <h1 className="font-display text-[52px] tablet:text-[84px] desktop:text-[112px] font-bold uppercase leading-none tracking-[-0.04em] text-ink">
              Design System
            </h1>
            <p className="max-w-[600px] font-sans text-[14px] tablet:text-[16px] desktop:text-[20px] leading-[1.4] tracking-[-0.02em] text-ink-secondary">
              Temporary preview verifying reference typography, Tailwind v4
              tokens, surface alternation, and shared UI primitives. Header,
              Hero, and homepage sections start in Phases 3–5.
            </p>
          </div>

          {/* Color Tokens */}
          <div className="flex flex-col gap-4">
            <Eyebrow tone="muted">Verified Reference Color Tokens</Eyebrow>
            <div className="grid grid-cols-2 gap-3 tablet:grid-cols-4 desktop:grid-cols-7">
              {COLOR_SWATCHES.map((swatch) => (
                <div
                  key={swatch.name}
                  className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface"
                >
                  <div className={`h-16 w-full ${swatch.token}`} />
                  <div className="p-3">
                    <p className="font-sans text-[14px] font-semibold text-ink">
                      {swatch.name}
                    </p>
                    <p className="font-mono text-[12px] text-muted">
                      {swatch.hex}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typography & Buttons */}
          <div className="grid gap-8 tablet:grid-cols-2">
            <div className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-surface p-6">
              <Eyebrow tone="muted">Reference Typography Hierarchy</Eyebrow>
              <h2 className="font-display text-[36px] tablet:text-[58px] desktop:text-[64px] font-bold uppercase leading-none tracking-[-0.04em] text-ink">
                Section H2
              </h2>
              <h3 className="font-display text-[30px] tablet:text-[42px] desktop:text-[48px] font-bold uppercase leading-[1.1] tracking-[-0.04em] text-ink">
                Subsection H3
              </h3>
              <h4 className="font-display text-[24px] tablet:text-[33px] desktop:text-[40px] font-bold uppercase leading-[1.2] tracking-[-0.02em] text-ink">
                Sub-display H4
              </h4>
              <p className="font-sans text-[14px] tablet:text-[16px] leading-[1.4] tracking-[-0.02em] text-ink-secondary">
                Geist body copy (`14px` mobile / `16px` desktop, `1.4em`
                leading, `-0.02em` tracking) paired with{' '}
                <span className="font-mono text-[12px] text-ink">
                  Roboto Mono
                </span>{' '}
                utility text.
              </p>
            </div>

            <div className="flex flex-col gap-5 rounded-[var(--radius-card)] bg-surface p-6">
              <Eyebrow tone="muted">Shared Button Primitives</Eyebrow>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" fullWidthOnMobile>
                  Start Your Training
                </Button>
                <Button variant="secondary" fullWidthOnMobile>
                  Email Me
                </Button>
                <Button variant="primary" disabled>
                  Disabled State
                </Button>
              </div>
              <p className="font-sans text-[14px] leading-[1.4] tracking-[-0.02em] text-ink-secondary">
                48px height, 8px radius, signature 4px left vertical indicator
                pill swapping to right bar with color inversion on hover.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Dark Surface & SectionHeader Verification */}
      <Section surface="dark">
        <div className="flex flex-col gap-8">
          <SectionHeader
            tone="dark"
            eyebrow="Surface Alternation • Dark Slate-Teal (#364e4f)"
            title="Section Header Primitive"
            description="Verifies dark surface contrast (#eff0e9 ink on #364e4f surface), Container max-widths, and responsive section padding (64px/16px mobile → 80px/40px tablet → 112px/40px desktop)."
          />
          <Container size="narrow" className="mx-0">
            <div className="rounded-[var(--radius-card)] bg-surface-warm p-6 text-ink">
              <p className="font-display text-[22px] tablet:text-[25px] desktop:text-[32px] font-bold uppercase leading-[1.2] tracking-[-0.02em]">
                Warm Taupe Card (#e8e2df)
              </p>
              <p className="mt-2 font-sans text-[14px] leading-[1.4] tracking-[-0.02em] text-ink-secondary">
                Verifies warm surface card token and 16px card border radius.
              </p>
            </div>
          </Container>
        </div>
      </Section>

      {/* Marquee Motion Utility Verification */}
      <div className="w-full overflow-hidden bg-surface py-6">
        <div className="animate-marquee gap-12 font-sans text-[14px] font-medium uppercase tracking-[-0.02em] text-ink">
          <span>• OSWALD DISPLAY</span>
          <span>• GEIST UI &amp; BODY</span>
          <span>• TAILWIND CSS V4 @THEME</span>
          <span>• REDUCED-MOTION SAFE</span>
          <span>• OSWALD DISPLAY</span>
          <span>• GEIST UI &amp; BODY</span>
          <span>• TAILWIND CSS V4 @THEME</span>
          <span>• REDUCED-MOTION SAFE</span>
        </div>
      </div>
    </main>
  );
}
