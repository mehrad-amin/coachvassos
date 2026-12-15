# Implementation Plan

A phased, section-by-section roadmap to faithfully recreate `https://trainer-sgs.framer.website/` for a real fitness coach under **Coach Rise**, architected as a reusable fitness-coach website template.

## Phase 0 — Reference Audits (Completed)
- Audited customer journey, routes, CTAs, contact/newsletter forms, and reference template boundaries.

## Phase 0.5 — Project Foundation & Living Documentation System (Completed)
- Established `AGENTS.md` and `docs/` living documentation system.

## Phase 1 — Technical Foundation (Completed & Verified)
- Next.js 15 App Router (JavaScript/JSX only, zero TypeScript) + Tailwind CSS v4.
- Organized folder structure (`src/`, `content/insights/`, `public/`, `assets/source/`).
- Reusable configuration (`src/config/site.js`, `media.js`, `forms.js`), data modules (`src/data/`), and local MDX foundation (`src/lib/mdx.js`).

## Phase 2 — Design System & Shared Components (Completed & Verified)
- Extracted exact reference typography, colors, spacing, radii, breakpoints (`810px` / `1440px`), and bar-swap CTA hover mechanic from `https://trainer-sgs.framer.website/`.
- Configured self-hosted fonts (`@fontsource/oswald`, `@fontsource/geist`, `@fontsource/roboto-mono`) in `src/app/layout.jsx`.
- Implemented Tailwind CSS v4 `@theme` semantic tokens and reduced-motion-safe utilities in `src/app/globals.css`.
- Built foundational shared UI primitives (`Button`, `Container`, `Section`, `Eyebrow`, `SectionHeader`) in `src/components/ui/` and verified build + live browser render across `1440×900`, `768×900`, `390×844`, and `375×812`.

## Phase 2.5 — Coach Media Preparation & Video Editing (Completed & Verified)
- Inspected all 5 newly supplied coach videos in `assets/source/videos/` (plus 6th reserve clip `Chest flies.mp4`) via `ffprobe` and full-duration contact sheets.
- Trimmed, muted, and encoded 5 web-optimized H.264 MP4s (`faststart`) in `public/videos/` + 5 poster frames in `public/images/video-posters/`, preserving all untouched original masters.
- Updated `src/config/media.js` and `docs/ASSET_INVENTORY.md` with full placement recommendations and Hero candidate evaluation.

## Phase 3 — Header & Navigation (Completed & Verified)
- Inspected `https://trainer-sgs.framer.website/` header across `1440×900`, `768×900`, `390×844`, and `375×812`.
- Recorded verified coach identity (Joel Vassos, `@coachvasso`, Online Fitness Coach) and copywriting direction in `docs/PROJECT_OVERVIEW.md` and `src/config/site.js`.
- Implemented accessible floating pill header & expandable dark dropdown menu (`src/components/layout/Header.jsx`) mounted globally in `src/app/layout.jsx`, verified across all 4 viewports with keyboard/Escape focus management and 0 console/network errors.

## Phase 4 — Homepage Hero (Completed & Verified)
- Inspected `https://trainer-sgs.framer.website/` Hero across `1440×900`, `768×900`, `390×844`, and `375×812`.
- Implemented responsive Homepage Hero (`src/components/sections/Hero.jsx`, `src/components/sections/HeroBackgroundVideo.jsx`) with verified Joel Vassos online coaching copy (`siteConfig.hero`), single-source responsive video (`coach-front-raises-hero.mp4` desktop / `coach-triceps-pushdown.mp4` mobile) + SSR `<picture>` poster + `prefers-reduced-motion` fallback, and `Apply for 1:1 Coaching` CTA (`/#contact`).
- Verified production build, live browser render across all 4 viewports, beginning/middle/end video playback framing, reduced-motion fallback, Header regression, and zero console/network errors.

## Phase 5 — First Post-Hero Section: Coaching Highlights Ticker (Completed & Verified)
- Recorded mandatory **Single-Page Website Architecture** decision (`D-14`) across project documentation.
- Inspected `https://trainer-sgs.framer.website/` post-Hero area and confirmed `#social-proof` (white ticker strip), `#stats` (rating & quote), and `#author` (coach bio) are **three separate standalone sections**.
- Implemented the first standalone post-Hero section (`#social-proof`) as `src/components/sections/HighlightsTicker.jsx`, populated from `siteConfig.highlightsTicker` (`src/config/site.js`) with 6 verified Joel Vassos 1:1 online coaching highlights (zero fabricated stats, ratings, or credentials).
- Refined `.marquee-track` in `src/app/globals.css` with compositor-only `translate3d` animation inside `@media (prefers-reduced-motion: no-preference)`, hover/focus/toggle pause support (WCAG 2.2.2), and clean static wrapping under `prefers-reduced-motion: reduce`.
- Verified production build (`npm run build`), live multi-viewport render (`1440×900`, `768×900`, `390×844`, `375×812`), Pause/Play interaction, Hero/Header regression, `0` horizontal overflow, `0` console errors, and `0` failed network requests.

## Phase 6 — Personalized Coach Bio / About Section (`#about`) (Completed & Verified)
- Inspected `https://trainer-sgs.framer.website/` `#author` section across `1440×900`, `768×900`, and `390×844` (including its scroll-triggered SVG `stroke-dashoffset` signature animation).
- Extracted a crisp portrait-framed still of Joel Vassos (`public/images/coach/joel-vassos-about.jpg`, `1200×1144`, `177 KB`) from untouched master `assets/source/videos/Trice push down.mp4` (`00:00:14.5`) and registered it in `mediaAssets.coach.aboutPortrait`.
- Authored provisional portfolio-demo coaching philosophy copy (Direction C — Balanced Coaching Philosophy, zero fabricated history/credentials) in `siteConfig.about` and updated Header's `About` link to `/#about`.
- Implemented `src/components/sections/About.jsx` (`#about`) and `src/components/sections/CoachSignature.jsx` (custom monoline `Joel Vassos` SVG draw animation triggered once on viewport entry, static under `prefers-reduced-motion: reduce`), mounted directly below `<HighlightsTicker />` in `src/app/page.jsx`.
- Verified production build (`npm run build`), live multi-viewport render (`1440×900`, `768×900`, `390×844`, `375×812`), `#about` anchor scroll, signature draw completion, Hero/Ticker/Header regression, `0` horizontal overflow, `0` console errors, and `0` failed network requests.

## Phase 7 — Personalized Testimonials / Client Feedback Section (`#testimonials`) (Completed & Verified)
- Inspected `https://trainer-sgs.framer.website/` `#stats` section and `#author` → `#programs` (`#eff0e9` → `#364e4f`) flat surface transition across `1440×900`, `768×900`, `390×844`, and `375×812`.
- Structured all four supplied real client messages from Joel Vassos's Instagram Testimonials highlight in `siteConfig.testimonials` (`src/config/site.js`) while preserving full verbatim source records, keeping all client identities strictly anonymous, omitting unverified ratings/casual joke (`"10/10 yelp review lol"`) and unclear text (`"Pt is worth is so far"`), and marking publication permission provisional pending Joel's confirmation.
- Implemented Server Component `src/components/sections/Testimonials.jsx` (`#testimonials`) on `surface="dark"` (`#364e4f`) directly below `<About />` in `src/app/page.jsx`, pairing a prominent warm-stone (`#eff0e9`) featured testimonial (`Confidence & Independence`, `Oswald 700` uppercase display quote + anonymous attribution rail) with a 3-column dark-charcoal supporting grid (`Strength & Programming`, stacked DM-inspired `Motivation & Accountability`, and `Coaching Experience`).
- Added `Testimonials` (`/#testimonials`) to `siteConfig.navigation.primary` right after `About`.
- Verified `npm run build` (exit `0`), zero `.ts`/`.tsx` files, live multi-viewport QA across `1440×900`, `768×900`, `390×844`, and `375×812`, Header anchor scroll clearance, Hero/Ticker/About/Header regression, `0` horizontal overflow, `0` console errors, and `0` failed network requests.

## Phase 8 — Personalized Programs & Coaching Packages Section (`#programs`) (Completed & Verified)
- Inspected `https://trainer-sgs.framer.website/` `#programs` section across `1440×900`, `768×900`, `390×844`, and `375×812`.
- Centralized Joel Vassos's two single-page coaching offers in `src/data/programs.js` (`1:1 Online Coaching` verified core service + `1:1 Personal Training` proposed demo service awaiting coach confirmation, omitting an unverified Hybrid offer to avoid artificial overlap), with exact provisional AUD (`A$`) pricing, effective unit prices, savings calculations, inclusions, and disclosure text.
- Mapped authentic Joel Vassos Phase 2.5 video posters in `src/config/media.js` (`coach-chest-fly-poster.jpg` for Online Coaching, `coach-cable-bicep-curl-poster.jpg` for Personal Training) — zero stock photos, zero reference imagery, zero autoplaying card videos.
- Created reusable client-side handoff utility `src/lib/selectedPackage.js` (`sessionStorage` + custom event) prepared for the future `#contact` application form without inventing a route or fake submission.
- Implemented `src/components/sections/Programs.jsx` and `src/components/sections/ProgramsCarousel.jsx` (native horizontal scroll-snap carousel, `40×40px` reference-style Prev/Next buttons, slide markers, WAI-ARIA `radiogroup` package selectors, live AUD total + effective unit price readout, CTA selection summary bar) mounted directly below `<Testimonials />` in `src/app/page.jsx`.
- Verified `npm run build` (exit `0`), zero `.ts`/`.tsx` files, reduced-motion CSS gating in production bundle, live browser QA across `1440×900`, `768×900`, `390×844`, and `375×812`, Header `/#programs` anchor scroll clearance, Hero/Ticker/About/Testimonials/Header regression, `0` horizontal overflow, `0` console errors, and `0` failed network requests.

## Phase 8.5 — Programs Section Refinement: Real 4-Package Carousel & Relevant Visuals (`#programs`) (Completed & Verified)
- Expanded `src/data/programs.js` to **four distinct coaching packages** (`1:1 Online Coaching` verified core service + `1:1 Personal Training`, `Custom Training Programme` [`4/8/12 Weeks`: `A$99`, `A$179`, `A$249`], and `Hybrid Coaching` [`1/3/6 Months`: `A$399`, `A$1,099`, `A$2,049`] proposed demo packages awaiting Joel's confirmation), with clear `idealFor` customer positioning and mathematically verified savings/unit rates.
- Replaced mismatched workout stills with service-matched local imagery in `src/config/media.js` and `public/images/programs/` (Joel's clean `coach-cable-bicep-curl-poster.jpg` for Online Coaching + 3 verified free Unsplash License photos by Vitaly Gariev, Jason Grant, and Marco Angelo downloaded locally and documented in `docs/ASSET_INVENTORY.md`).
- Refactored `src/components/sections/ProgramsCarousel.jsx` into a true 4-card horizontal scroll-snap carousel showing 2 complete cards at once on desktop (`>=1024px`, advancing 1 card at a time across `01–02 / 04` → `02–03 / 04` → `03–04 / 04` with zero empty trailing slide) and 1 primary card + peek on tablet/mobile (`<=1023px`, `01 / 04` → `04 / 04`).
- Verified `npm run build` (exit `0`, `/` `10.4 kB` / `117 kB` First Load JS), zero `.ts`/`.tsx` files, live 5-viewport QA (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`), all pricing/keyboard/CTA interactions, Header/Hero/Ticker/About/Testimonials regression, `0` horizontal overflow, `0` console errors, and `0` failed network requests (`46/46` OK).

## Phase 8 (Coaching Benefits) — Why Work With Joel (`#benefits`) & New Video Preparation (Completed & Verified)
- Inspected untouched `assets/source/videos/IMG_0690.mp4` (`1440×1920`, `71.57 s`, `31.71 MB`) via `ffprobe` and contact sheets, selected `00:00:42–00:00:54` (`12.0 s`), encoded muted `public/videos/coach-joel-benefits.mp4` (`720×960`, H.264 `yuv420p`, `+faststart`, `0` audio streams, `1.16 MB`, `-96.34%`) + poster `public/images/video-posters/coach-joel-benefits-poster.jpg` (`105 KB`), and registered it in `src/config/media.js` & `docs/ASSET_INVENTORY.md`.
- Implemented `src/components/sections/CoachingBenefits.jsx` and `src/components/sections/BenefitsCoachVideo.jsx` (`#benefits`) directly below `#programs` in `src/app/page.jsx`, recreating the reference `#process` visual composition with original provisional copy (`siteConfig.benefits`) and viewport-aware, reduced-motion-safe portrait video playback.
- Verified `npm run build` (exit `0`, `/` `11.3 kB` / `118 kB` First Load JS), zero `.ts`/`.tsx` files, live 5-viewport QA (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`), desktop card symmetry, single video fetch (`HTTP 206`), Hero/About/Testimonials/Programs regression, `0` horizontal overflow, `0` console errors, and `0` failed network requests.

## Phase 9 — Process / How It Works (`#process`) + Navigation Reconciliation (Completed & Verified)
- Inspected `https://trainer-sgs.framer.website/#process` desktop and stacked layouts for visual proportions, warm off-white surface, condensed uppercase typography, CTA alignment, and Step 1–4 pill styling.
- Authored provisional four-step coaching journey copy in `src/data/process.js` (`A Clearer Path to Your Stronger Self.` + Steps 1–4: `Apply & Share Your Goals`, `Understand Your Starting Point`, `Build Your Coaching Plan`, `Train, Progress & Adapt`) without fabricating unverified deliverables, response times, check-in schedules, apps, or guarantees.
- Built `src/components/sections/Process.jsx` and `src/components/sections/ProcessSteps.jsx` (`#process`) below `#benefits` in `src/app/page.jsx`, with WAI-ARIA `tablist`/`tab`/`tabpanel` keyboard navigation (`ArrowLeft`/`ArrowRight`/`Home`/`End`), non-color-only active bottom border indicator, subtle reduced-motion-safe entrance fade (`.process-panel-enter` in `src/app/globals.css`), and `Apply for 1:1 Coaching` CTA (`/#contact`).
- Reconciled `siteConfig.navigation.primary` (`src/config/site.js`) to display only implemented sections plus the preserved `Contact` CTA (`Home`, `About`, `Testimonials`, `Programs`, `Benefits`, `How It Works` → `/#process`, `Contact` → `/#contact`), removing `Insights` from Header navigation while keeping its MDX infrastructure intact and omitting unbuilt `Results` and `FAQs`.
- Verified `npm run build` (exit `0`, `/` `11.9 kB` / `118 kB` First Load JS), zero `.ts`/`.tsx` files, live 5-viewport QA (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`), Header anchor clearance, all 4 steps + keyboard navigation, Hero/`#about`/`#testimonials`/`#programs`/`#benefits` regression, `0` horizontal overflow, `0` console errors, and `0` failed network requests.

## Phase 10 — Results & Transformations (`#results`) + Results Navigation Integration (Completed & Verified)
- Located and verified all three supplied transformation comparison masters in `assets/source/images/` (`transformation-comparison-01-original.jpg` `640×640`, `transformation-comparison-02-original.jpg` `640×640`, `transformation-comparison-03-original.jpg` `1122×1402`) and published `public/images/results/transformation-comparison-03.jpg` while keeping all original masters untouched.
- Authored centralized, source-derived transformation data in `src/data/results.js` (`resultsContent` + `transformations`) grounded strictly in Joel Vassos's supplied Instagram captions without fabricating names, metrics, medical claims, or quotes.
- Built Server Component `src/components/sections/Results.jsx` (`#results`) on `surface="dark"` (`#364e4f`) directly below `<Process />` in `src/app/page.jsx`, implementing the exact alternating desktop sequence (`TEXT | IMAGE` → `IMAGE | TEXT` → `TEXT | IMAGE`), logical mobile/tablet vertical reading order (Image → Label → Heading → Description → Metrics → Quote), natural-aspect-ratio framing (zero cropping, subtle `BEFORE`/`AFTER` corner pills, no slider over pre-combined assets), and clear visual/semantic distinction for Joel Vassos's personal transformation (Row 2).
- Added `Results` (`/#results`) to `siteConfig.navigation.primary` (`src/config/site.js`) between `How It Works` and `Contact` (keeping `FAQs` omitted until Phase 11 and `Insights` absent from Header nav).
- Verified `npm run build` (exit `0`, `/` `12 kB` / `118 kB` First Load JS), `0` `.ts`/`.tsx` files, live 5-viewport headless Chrome CDP QA (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`) with screenshots, Header anchor clearance, Hero–Process regression, `0` horizontal overflow, `0` console errors, and `0` failed requests.

## Phase 11 — Frequently Asked Questions (`#faq`) + FAQ Navigation Integration (Completed & Verified)
- Inspected `https://trainer-sgs.framer.website/#faq` via headless Chrome CDP to verify exact surface (`#eff0e9`), centered narrow column, uppercase `Oswald 700` heading, pure-white `16px`-radius accordion cards (`16px` vertical gap, first item open by default), and `"Still have questions?"` secondary CTA block.
- Authored 7 tailored provisional portfolio-demo Q&As in `src/data/faqs.js` grounded strictly in Joel Vassos's verified 1:1 online coaching scope (zero fabricated policies, guarantees, operational promises, or definitive demo prices).
- Built Server Component `src/components/sections/FAQ.jsx` and accessible single-open Client Component `src/components/sections/FAQAccordion.jsx` (semantic `<h3> > <button>` triggers, `aria-expanded`, `aria-controls`, `hidden` panels, reduced-motion-safe `.faq-panel-enter`), mounted directly below `<Results />` in `src/app/page.jsx`.
- Added `FAQs` (`/#faq`) to `siteConfig.navigation.primary` (`src/config/site.js`) between `Results` and `Contact` (exact 9-item navigation order; `Insights` remains absent).
- Verified `npm run build` (exit `0`, `/` `12.4 kB` / `119 kB` First Load JS), `0` `.ts`/`.tsx` files, live 5-viewport headless Chrome CDP QA (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`) with screenshots, click + Spacebar keyboard + `prefers-reduced-motion: reduce` checks, Header desktop/mobile anchor clearance, Hero–Results regression, `0` horizontal overflow, `0` duplicate IDs, `0` console errors, and `0` failed requests.

## Phase 12 — Contact Section & 1:1 Online Coaching Application Form (`#contact`) (Completed & Verified)
- Inspected `https://trainer-sgs.framer.website/#contact` at desktop (`1440×900`) and mobile (`390×844`) to verify its dark-surface outer framing, elevated warm-stone (`#eff0e9`) `16px`-radius form card, and hybrid translucent top-rounded bottom-underlined inputs.
- Replaced `src/config/forms.js` with centralized `coachingApplicationConfig`, `validateApplicationField`, `validateCoachingApplication`, and `normalizeCoachingApplication` (17 questions / 21 stable snake_case keys + `selected_program` nested object, structured for future Google Sheets column mapping without implementing any backend or external API).
- Built Server Component `src/components/sections/Contact.jsx` (`#contact`, `surface="dark"` `#364e4f`) and Client Component `src/components/sections/CoachingApplicationForm.jsx` (4 visually distinct single-page groups, live `#programs` sync via `src/lib/selectedPackage.js`, multi-select checkboxes, single-select radios, 4 conditional fields with stale-value cleanup, accessible validation + focus routing, and demo-only in-memory `APPLICATION RECEIVED` confirmation with explicit portfolio-demo disclosure), mounted directly below `<FAQ />` in `src/app/page.jsx`.
- Verified `npm run build` (exit `0`, `/` `21.2 kB` / `127 kB` First Load JS), 5-viewport browser QA (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`), full `#programs`-to-`#contact` synchronization, conditional cleanup, Node payload normalization check, `0` horizontal overflow, `0` console errors, and `0` failed requests.

## Final Phase — Responsive Footer (Completed & Verified)
- Inspected `https://trainer-sgs.framer.website/` Footer across desktop and mobile viewports (warm `#eff0e9` surface, `#212727` charcoal ink, dark rounded-square social icon badges, full-width bottom brand wordmark, zero contact duplication).
- Centralized Footer copy, verified 8-item navigation list, and `Designed & Developed by` credit prefix in `siteConfig.footer` & `siteConfig.agency` (`src/config/site.js`).
- Implemented Server Component `src/components/layout/Footer.jsx` and Client Component `src/components/layout/BackToTopButton.jsx` mounted globally in `src/app/layout.jsx`, with verified coach identity (`Joel Vassos — Online Fitness Coach`), concise coaching description, 8 verified internal anchor links, verified Instagram link (`@coachvasso`), semantic reduced-motion-safe `Back to top` button, full-width `JOEL VASSOS` display wordmark, dynamic copyright year (`© [Current Year] Joel Vassos. All rights reserved.`), and distinct mandatory `Designed & Developed by Coach Rise` studio credit (plain text; zero unbuilt `/legal/*` links or placeholder contact links).
- Verified `npm run build` (exit `0`, `/` `21.3 kB` / `128 kB` First Load JS), `0` `.ts`/`.tsx` files, live 5-viewport headless Chrome CDP QA (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`) with screenshots, anchor navigation, Back-to-Top (normal + `prefers-reduced-motion: reduce`), keyboard focusability, `0` horizontal overflow, `0` console errors, and `0` failed requests.

## Confirmed Remaining Implementation Order (Pending User Approval)
1. **Comprehensive Final Website QA Audit (`docs/FINAL_QA_REPORT.md`)**: Completed on 2026-12-15.

## Phase 13 — Complete Cloudflare OpenNext & Wrangler Setup (Completed & Locally Verified)
- Installed `@opennextjs/cloudflare@1.21.0` (`dependencies`) and `wrangler@4.173.1` (`devDependencies`), verified directly compatible with `Next.js 15.5.29` and `Node v24.21.0` with zero framework upgrades.
- Created `wrangler.jsonc` (Worker `coachvassos`, `.open-next/worker.js`, `.open-next/assets`, `compatibility_date: "2026-12-08"`, `nodejs_compat`, `global_fetch_strictly_public`, `WORKER_SELF_REFERENCE` → `coachvassos`), infrastructure-only `open-next.config.ts` (`defineCloudflareConfig({})`, no mandatory R2/KV resources), `public/_headers` (immutable `/_next/static/*` caching), `.dev.vars`, and `.dev.vars.example`.
- Integrated `initOpenNextCloudflareForDev()` into `next.config.mjs`, updated `.gitignore` (`.open-next`, `.wrangler`, `.dev.vars*`, `!.dev.vars.example`), and added `preview`, `deploy`, `upload`, and `cf-typegen` scripts to `package.json`.
- Verified `npm run build`, `npx opennextjs-cloudflare build`, `npx wrangler deploy --dry-run` (`950.57 KiB` gzip, `130` assets), `Cache-Control` headers, and 5-viewport browser QA against the live local `workerd` preview (`http://127.0.0.1:8787`) with `0` console errors, `0` failed requests, and `0` horizontal overflow.
- Documented complete GitHub & Cloudflare Workers handoff in `docs/CLOUDFLARE_DEPLOYMENT.md` and recorded `D-25` in `docs/DECISIONS_LOG.md`.
