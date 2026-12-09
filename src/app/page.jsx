import { siteConfig } from '@/config/site';
import { mediaAssets } from '@/config/media';
import { programs } from '@/data/programs';
import { faqs } from '@/data/faqs';
import { processSteps } from '@/data/process';
import { transformationComparisons } from '@/data/testimonials';
import { getAllInsights } from '@/lib/mdx';

/**
 * Phase 1 — Technical Foundation Verification Shell.
 *
 * Intentionally minimal: verifies Next.js App Router, Tailwind CSS,
 * reusable config/data modules, local MDX parsing, and organized media paths.
 *
 * Website sections (Header, Hero, Programs, Results, Process, About, FAQs,
 * Contact, Footer) will be implemented section-by-section starting in Phase 2+.
 */
export default function FoundationStatusPage() {
  const insights = getAllInsights();

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <header className="border-b border-border pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">
          {siteConfig.agency.name} • Phase 1 — Technical Foundation
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
          Base Application Verification Shell
        </h1>
        <p className="mt-2 text-sm text-muted">
          Next.js App Router (JS/JSX only) + Tailwind CSS + Reusable Config/Data
          + Local MDX foundation is running cleanly.
        </p>
      </header>

      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-5">
          <h2 className="text-sm font-semibold text-foreground">
            Reusable Configuration
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-muted">
            <li>Coach Identity: {siteConfig.coach.brandName}</li>
            <li>Agency Attribution: {siteConfig.agency.name}</li>
            <li>Primary Nav Links: {siteConfig.navigation.primary.length}</li>
            <li>
              Booking Integration:{' '}
              {siteConfig.booking.enabled ? 'Enabled' : 'Deferred (Phase 9)'}
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5">
          <h2 className="text-sm font-semibold text-foreground">
            Data Modules &amp; Local MDX
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-muted">
            <li>Program Routes Configured: {programs.length}</li>
            <li>Process Steps Configured: {processSteps.length}</li>
            <li>FAQ Items Configured: {faqs.length}</li>
            <li>Local MDX Articles Detected: {insights.length}</li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 sm:col-span-2">
          <h2 className="text-sm font-semibold text-foreground">
            Supplied Coach Media Assets Verified
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-muted">
            <li>
              Web-Optimized Video:{' '}
              <code className="rounded bg-surface-elevated px-1.5 py-0.5 text-xs text-foreground">
                {mediaAssets.videos.coachCablePushdown.src}
              </code>{' '}
              ({mediaAssets.videos.coachCablePushdown.width}&times;
              {mediaAssets.videos.coachCablePushdown.height},{' '}
              {mediaAssets.videos.coachCablePushdown.aspectRatio}, muted)
            </li>
            <li>
              Transformation Comparisons Loaded:{' '}
              {transformationComparisons.length} files in{' '}
              <code className="rounded bg-surface-elevated px-1.5 py-0.5 text-xs text-foreground">
                public/images/results/
              </code>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
