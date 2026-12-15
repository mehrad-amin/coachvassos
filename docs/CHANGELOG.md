# Changelog

All notable changes to this project will be documented here. Entries reflect only what has actually been created, implemented, or verified.

## [0.14.2] — 2026-12-15 — Cloudflare Worker Rename (`coach-rise-trainer` → `coachvassos`)
### Changed
- **Wrangler Worker & Service Binding Rename (`wrangler.jsonc`)**:
  - Updated Cloudflare Worker `name` from `coach-rise-trainer` to `coachvassos` and updated `WORKER_SELF_REFERENCE.service` to `coachvassos` to match the Cloudflare Workers Builds target (`https://coachvassos.workers.dev`) and resolve Cloudflare deploy error `10143`.
  - Preserved all existing Wrangler settings (`main`, `assets`, `compatibility_date`, `compatibility_flags`, `ASSETS`, `WORKER_SELF_REFERENCE`), `package.json` name (`coach-rise-trainer`), and local/GitHub repository naming.
- Updated `docs/CLOUDFLARE_DEPLOYMENT.md`, `docs/PROJECT_STATUS.md`, `docs/IMPLEMENTATION_PLAN.md`, and `docs/CHANGELOG.md` to distinguish repository name (`coach-rise-trainer`) from Cloudflare Worker name (`coachvassos`).

## [0.14.1] — 2026-12-15 — Pre-Deployment Polish: Hero Mobile Intro Text Positioning (`QA-02`)
### Changed
- **Mobile-Only Hero Intro Positioning (`src/components/sections/Hero.jsx`)**:
  - Fixed `QA-02` where the two-line introductory text (`Online Fitness Coach` / `1:1 Coaching · @coachvasso`) overlapped Joel Vassos's forehead/hairline on narrow mobile screens (`375×812`, `390×844`).
  - Applied a mobile-only (`<810px` / below `tablet:`) layout adjustment: updated foreground container top padding from `pt-[112px]` to `pt-[76px]` and the `hero.eyebrowLines` wrapper from `w-full pl-14 tablet:pl-[140px] desktop:pl-[200px]` to `mb-auto w-full pl-0 tablet:mb-0 tablet:pl-[140px] desktop:pl-[200px]`.
  - Preserved the main H1 headline, supporting paragraph, primary CTA, video sources/crop (`object-[32%_35%]` / `tablet:object-[50%_26%]`), scrims, bottom `JOEL VASSOS` wordmark, and `>=810px` desktop/tablet layout untouched.
  - Preserved all three pre-existing approved working-tree changes (`docs/ASSET_INVENTORY.md`, `src/config/media.js`, `public/images/programs/online-coaching.jpg`) untouched.
- Updated `docs/FINAL_QA_REPORT.md`, `docs/PROJECT_STATUS.md`, and `docs/CHANGELOG.md`.

### Verified
- `npm run build` exited `0` (after clearing stale `.next/` cache; `/` static prerendered at `21.3 kB` / `128 kB` First Load JS) and `npx opennextjs-cloudflare build` exited `0` (`.open-next/worker.js` + `.open-next/assets/`).
- Verified live in local Cloudflare Workers preview (`http://127.0.0.1:8787/`) across all 5 viewports (`375×812`, `390×844`, `768×900`, `1024×768`, `1440×900`):
  - `375×812`, `390×844`, and `768×900` (`<810px`): Intro text sits cleanly in upper-left negative space at `y=76–118px`, `left=16px` (`22px` below Header pill), completely clear of Joel's face/head.
  - `1024×768` and `1440×900` (`>=810px`): Desktop/tablet Hero layout unchanged (`left=180px` at `1024px`, `top=228.5px / left=240px` at `1440px`).
  - Focused regressions passed: Header open/close, Hero CTA → `#contact`, mobile/desktop Hero video (`206`) & `<picture>` poster (`200`), DOM/CSS reduced-motion fallback, `0` horizontal overflow, `0` console errors, and `0` failed requests.

## [0.14.0] — 2026-12-15 — Phase 13: Cloudflare Workers OpenNext & Wrangler Deployment Setup
### Added & Changed
- **Cloudflare Workers Adapter & Tooling (`package.json`, `package-lock.json`)**:
  - Installed `@opennextjs/cloudflare@^1.21.0` (`1.21.0` in `dependencies`) and `wrangler@^4.173.1` (`4.173.1` in `devDependencies`), preserving `Next.js 15.5.29`, `React 19.3.1`, `React DOM 19.3.1`, and `Tailwind CSS 4.3.5` with zero framework upgrades.
  - Added Cloudflare workflow scripts (`preview`, `deploy`, `upload`, `cf-typegen`) while preserving `dev`, `build`, `start`, and `lint`.
- **OpenNext, Wrangler & Static Asset Configuration**:
  - Created `wrangler.jsonc` targeting Worker `coach-rise-trainer` (`.open-next/worker.js`, `.open-next/assets` → `ASSETS`, `compatibility_date: "2026-12-08"`, `compatibility_flags: ["nodejs_compat", "global_fetch_strictly_public"]`, `WORKER_SELF_REFERENCE` self-binding; zero account-specific IDs, secrets, or mandatory R2/KV bindings).
  - Created infrastructure-only `open-next.config.ts` (`defineCloudflareConfig({})`); all application code in `src/` remains 100% JavaScript / JSX.
  - Updated `next.config.mjs` with `initOpenNextCloudflareForDev()` while preserving existing tracing and image configuration.
  - Created `public/_headers` applying `Cache-Control: public,max-age=31536000,immutable` strictly to `/_next/static/*`.
  - Created `.dev.vars` (gitignored, `NEXTJS_ENV=development`) and committed `.dev.vars.example`, and updated `.gitignore` for `.open-next`, `.wrangler`, and `.dev.vars*`.
- **Documentation**:
  - Created `docs/CLOUDFLARE_DEPLOYMENT.md` and updated `docs/PROJECT_STATUS.md`, `docs/PROJECT_OVERVIEW.md`, `docs/DECISIONS_LOG.md` (`D-25`), `docs/IMPLEMENTATION_PLAN.md`, `docs/KNOWN_ISSUES.md`, and `docs/CHANGELOG.md`.

### Verified
- `npm run build` exited `0` (`/` static prerendered at `21.3 kB` / `128 kB` First Load JS).
- `npx opennextjs-cloudflare build` exited `0`, generating `.open-next/worker.js` and `.open-next/assets/` (including `_headers`).
- `npx wrangler deploy --dry-run` exited `0` (`130` static assets, `Total Upload: 4554.28 KiB / gzip: 950.57 KiB`, `WORKER_SELF_REFERENCE` and `ASSETS` bindings verified; no remote deployment performed).
- Verified live `Cache-Control` response headers on local `workerd` preview (`http://127.0.0.1:8787`): `/` returned `200` (`s-maxage=31536000`) and `/_next/static/css/*.css` returned `200` (`public,max-age=31536000,immutable`).
- Verified 5-viewport browser QA (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`) against `http://127.0.0.1:8787` covering Header menu & anchors, Hero video/poster switching, About, Testimonials, Programs carousel & package selection, Contact sync/validation/demo submission, and Footer (`0` horizontal overflow, `0` broken images, `0` console errors, `0` failed requests).

## [0.13.0] — 2026-12-15 — Final Phase: Responsive Footer with Coach Rise Credit
### Added & Changed
- **Centralized Footer Configuration (`src/config/site.js`)**:
  - Added `siteConfig.footer` (`description`, `navigationHeading`, `socialHeading`, `backToTopLabel`, and 8 verified internal `links`: `Home`, `About`, `Testimonials`, `Programs`, `Benefits`, `How It Works`, `Results`, `Contact`) and `siteConfig.agency.creditPrefix` (`'Designed & Developed by'`).
- **Global Responsive Footer & Back-to-Top (`src/components/layout/Footer.jsx`, `src/components/layout/BackToTopButton.jsx`, `src/app/layout.jsx`)**:
  - Built Server Component `Footer.jsx` on warm stone (`#eff0e9`, `bg-background text-ink`) transitioning cleanly from `#contact` (`#364e4f`) above, mounted globally in `src/app/layout.jsx` as a top-level `<footer>` landmark.
  - Included verified coach identity (`Joel Vassos — Online Fitness Coach`), concise 1:1 online coaching description (muscle building, fat loss, strength, structured training & nutrition — zero invented claims), 2×4 `<nav aria-label="Footer">` internal links, verified Instagram `@coachvasso` link (`https://www.instagram.com/coachvasso/`, `target="_blank"`, `rel="noopener noreferrer"`, dark rounded-square icon badge), and full-width `JOEL VASSOS` editorial wordmark bookending the Hero.
  - Built Client Component `BackToTopButton.jsx` (`<button type="button">`) scrolling smoothly to `y = 0` and falling back to instant scroll under `prefers-reduced-motion: reduce`.
  - Added hairline-separated bottom bar with dynamic copyright (`© [Current Year] Joel Vassos. All rights reserved.`) and visually distinct mandatory studio attribution (`Designed & Developed by Coach Rise`, rendered as plain text while `siteConfig.agency.url` is empty).
  - Intentionally omitted unbuilt `/legal/*` links and avoided repeating `#contact` placeholder contact details (zero `mailto:`, `tel:`, or `wa.me` links in Footer).
- Updated `docs/PROJECT_STATUS.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/DESIGN_SYSTEM.md`, `docs/WEBSITE_STRUCTURE.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/homepage/README.md`, and `docs/CHANGELOG.md`.

### Verified
- Verified `0` `.ts`/`.tsx` files in `src/` and clean production build (`npm run build` exit `0`, compiled in `79s`, `/` static prerendered at `21.3 kB` / `128 kB` First Load JS; ESLint not configured in `package.json`).
- Verified live production-server browser QA via headless Chrome CDP across all 5 target viewports (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`) plus visual screenshot inspection of all 5 viewports:
  - `0` horizontal overflow, `0px` seam gap from `#contact`, `0px` wordmark overflow, `>=40px` nav link height, `44px` Instagram & Back-to-Top tap targets.
  - All 8 internal anchor targets exist and scroll cleanly (`#programs` verified), `Back to top` verified under both normal motion and `prefers-reduced-motion: reduce` (`yAfterImmediate: 0`), keyboard focus verified, `0` console errors, and `0` failed network requests.

## [0.12.1] — 2026-12-15 — Phase 12 Refinement: Coach Contact Information Panel (`#contact`)
### Added & Changed
- **Centralized Temporary Demo Contact Details (`src/config/site.js`)**:
  - Updated `siteConfig.contact` as the single source of truth for temporary demo placeholders awaiting Joel Vassos's confirmation (`email: 'test@gmail.com'`, `whatsapp: '+61 400 000 000'`, `location: 'Sydney, Australia'`, `isPlaceholderDemo: true`, `demoDisclosure: 'Demo contact details — awaiting confirmation'`, `panelHeading: 'Get In Touch'`, `panelDescription`).
- **Contact Sidebar Refinement (`src/components/sections/Contact.jsx`)**:
  - Added the Framer-inspired `GET IN TOUCH` contact-information panel to the left editorial column with consistent Lucide-style icons (`Mail`, `MessageCircle`, `MapPin`, `Instagram`) inside `8px`-rounded `#eff0e9` icon badges, restrained dark cards, and a subtle demo disclosure.
  - Rendered temporary placeholders (`Email`, `WhatsApp`, `Location`) strictly as non-clickable text (zero `mailto:`, `tel:`, or `wa.me` links) while keeping verified `Instagram` (`@coachvasso` → `https://www.instagram.com/coachvasso/`) as the sole functional external link.
  - Preserved the existing 17-field `CoachingApplicationForm.jsx`, validation, normalized payload, and `#programs` synchronization untouched; used a 2-column tablet grid (`sm:grid-cols-2 lg:grid-cols-1`) to keep tablet/mobile sidebar height balanced.
- Updated `docs/homepage/contact.md`, `docs/KNOWN_ISSUES.md`, and `docs/CHANGELOG.md`.

### Verified
- Verified clean production build (`npm run build` exit `0`, compiled in `19.8s`, `/` `21.2 kB` / `127 kB` First Load JS).
- Verified live browser QA across all 5 viewports (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`): `GET IN TOUCH` panel, non-clickable placeholders, functional `@coachvasso` link, `#programs` → `#contact` sync, form validation regression, `0` horizontal overflow, `0` console errors, and `0` failed network requests (`50/50`).

## [0.12.0] — 2026-12-15 — Phase 12: Contact Section & 1:1 Online Coaching Application Form (`#contact`)
### Added & Changed
- **Coaching Application Schema, Validation & Normalization (`src/config/forms.js`)**:
  - Defined `coachingApplicationConfig` for Joel Vassos's 17-field 1:1 Online Coaching Application Form organized into 4 single-page groups (`01 / Your Details`, `02 / Your Fitness Goals`, `03 / Your Training & Lifestyle`, `04 / Coaching & Next Steps`), using stable snake_case field IDs and normalized option values ready for future Google Sheets column mapping (Google Sheets integration NOT implemented).
  - Implemented `validateApplicationField()`, `validateCoachingApplication()`, and `normalizeCoachingApplication(values, selectedPackage)` with email/international-phone validation, whitespace-only rejection, multi-select (`fitness_goals`, `current_challenges`) checks, conditional required validation (`fitness_goals_other`, `physical_limitations_details`), automatic stale-value cleanup for hidden conditional fields, and nested `selected_program` object (`program_id`, `program_name`, `pricing_option_id`, `pricing_option_name`, `duration`, `price`, `currency`) or `null`.
  - Deliberately omitted newsletter/marketing opt-ins and unconfirmed pricing questions (e.g., `$150/month`).
- **Contact Section & Interactive Application Form (`src/components/sections/Contact.jsx`, `src/components/sections/CoachingApplicationForm.jsx`, `src/app/globals.css`, `src/app/page.jsx`)**:
  - Built Server Component `Contact.jsx` (`#contact`) on dark slate-teal (`#364e4f`) directly below `<FAQ />` (`#eff0e9`), pairing a sticky desktop editorial column (overview chips + verified `@coachvasso` Instagram link) with an elevated warm-stone (`#eff0e9`) `16px`-radius application card and hybrid translucent top-rounded bottom-underlined inputs matching the Framer reference.
  - Built Client Component `CoachingApplicationForm.jsx` wired live to `#programs` via `src/lib/selectedPackage.js` (`readSelectedPackage` + `subscribeSelectedPackage`), displaying `YOUR SELECTED COACHING PLAN` (or neutral `"No coaching plan selected yet."`) with clear preference/non-purchase wording and link back to `#programs`.
  - Implemented accessible native `<input type="checkbox">` / `<input type="radio">` option tiles (`min-h-[48px]`), blur/submit/live-clear validation, `aria-invalid`, conditional `aria-describedby`, `aria-controls`/`aria-expanded`, polite `aria-live` announcements, and first-invalid focus routing.
  - Implemented portfolio-demo in-memory submission (`APPLICATION RECEIVED` confirmation state, applicant & selected plan summary, explicit disclosure *"This is a portfolio demo. Your application details have not been transmitted or stored."*, and reset/return actions; zero network transmission and zero application persistence).
  - Added `.contact-panel-enter` to the reduced-motion-gated animation rule in `src/app/globals.css` and mounted `<Contact />` in `src/app/page.jsx`, activating all `/#contact` CTAs and Header `Contact` navigation.
- Added `docs/homepage/contact.md` and updated `docs/PROJECT_STATUS.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/WEBSITE_STRUCTURE.md`, `docs/DECISIONS_LOG.md`, `docs/homepage/README.md`, and `docs/CHANGELOG.md`.

### Verified
- Verified clean production build (`npm run build` exit `0`, compiled in `21.2s`, `/` static prerendered, `21.2 kB` route size, `127 kB` First Load JS).
- Verified live browser QA against production server (`localhost:3012`) across all 5 required viewports (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`):
  - Direct `#contact` load without program selection (`"No coaching plan selected yet."`), Header `Contact` navigation & menu close.
  - Full `#programs`-to-`#contact` synchronization (`1:1 Online Coaching · 3 Months · A$549` → live update to `6 Months · A$999` → multi-round navigation persistence with zero stale data).
  - Empty submit validation (16 required fields highlighted, focus routed to `#first_name`), email format validation on blur, all 4 conditional fields show/hide & stale cleanup, full valid demo submission (`APPLICATION RECEIVED` + demo disclosure), and form reset preserving `#programs` selection.
  - Verified `0` horizontal overflow at all 5 viewports, `>=48px` touch targets, `0` console errors, `0` failed requests, and `0` POST/external submission requests.
- Verified normalized application payload directly via Node against `src/config/forms.js` (confirming exact keys, `selected_program` nested object & `null` state, boolean `has_physical_limitations`, and stale conditional value stripping).

## [0.11.0] — 2026-12-15 — Phase 11: Frequently Asked Questions (`#faq`) + FAQ Navigation Integration
### Added & Changed
- **Personalized FAQ Data Module (`src/data/faqs.js`)**:
  - Replaced the Phase 1 stub with 7 tailored, provisional portfolio-demo Q&As (`faqContent` + `faqs`) addressing real prospective-client questions for Joel Vassos's 1:1 online coaching (inclusions, beginners, experienced lifters, muscle/fat-loss goals, gym/equipment needs, busy schedules, and ongoing adaptation + getting started).
  - Grounded strictly in verified coach scope without fabricating unverified operational promises (no free strategy call, response-time SLA, check-in cadence, coaching app, onboarding timeline, refund/cancellation terms, guaranteed results, medical claims, or unverified credentials).
- **Accessible Single-Open FAQ Section (`src/components/sections/FAQ.jsx`, `src/components/sections/FAQAccordion.jsx`, `src/app/globals.css`, `src/app/page.jsx`)**:
  - Built Server Component `FAQ.jsx` (`#faq`) on warm off-white (`#eff0e9`) directly below `<Results />` (`#364e4f`, `0px` seam gap), matching the Framer reference's centered narrow editorial column (`max-w-[680px]`), uppercase `Oswald 700` display heading, white `16px`-radius accordion cards (`16px` desktop gap), and `"Still have questions?"` secondary CTA (`Get In Touch` → `/#contact`).
  - Built Client Component `FAQAccordion.jsx` with single-open behavior (Question 1 open by default), semantic `<h3> > <button type="button">` triggers, `aria-expanded` / `aria-controls` / stable unique panel IDs, `hidden` on collapsed panels, geometric `+` / `−` toggle pill, visible focus ring (`focus-visible:outline-accent`), and reduced-motion-gated `.faq-panel-enter` entrance in `src/app/globals.css`.
  - Mounted `<FAQ />` directly below `<Results />` in `src/app/page.jsx`.
- **Header Navigation Integration (`src/config/site.js`)**:
  - Added `{ label: 'FAQs', href: '/#faq' }` to `siteConfig.navigation.primary` in exact order: `Home`, `About`, `Testimonials`, `Programs`, `Benefits`, `How It Works`, `Results`, `FAQs`, `Contact` (`Insights` remains absent from Header nav).
- Updated `docs/PROJECT_STATUS.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/WEBSITE_STRUCTURE.md`, `docs/DECISIONS_LOG.md`, `docs/homepage/README.md`, and `docs/CHANGELOG.md`.

### Verified
- Verified `0` `.ts`/`.tsx` files in `src/` and clean production build (`npm run build` exit `0`, compiled in `6.1s`, `/` static prerendered, `12.4 kB` route size, `119 kB` First Load JS).
- Live production-server browser QA via headless Google Chrome CDP across all 5 target viewports (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`) plus visual screenshot inspection of all 5 viewports:
  - Verified exact 9 Header links, Escape dismissal + focus restoration, and `FAQs` click closing menu + updating hash to `#faq` with `+98px` (`1440×900`) and `+69px` (`390×844`) clearance below the floating Header pill.
  - Verified single-open accordion transitions (initial Item 1 open → click Item 2 → collapse Item 2 → click Item 7 → Spacebar toggle on Item 3), `hidden` panel sync, `0` duplicate IDs, comfortable tap target heights (`64px–75px`), and `prefers-reduced-motion: reduce` (`animationName: "none"`).
  - Verified Hero–Results regression (`9` sections in exact vertical order, `0px` seam gap from `#results` to `#faq`), `0` horizontal page overflow on all 5 viewports, `0` console errors, and `0` failed network requests.

## [0.10.0] — 2026-12-15 — Phase 10: Results & Transformations (`#results`) + Results Navigation Integration
### Added & Changed
- **Transformation Assets & Media Registry (`public/images/results/`, `src/config/media.js`, `docs/ASSET_INVENTORY.md`)**:
  - Located and visually verified all three supplied transformation masters in `assets/source/images/` (`transformation-comparison-01-original.jpg` `640×640`, `transformation-comparison-02-original.jpg` `640×640`, `transformation-comparison-03-original.jpg` `1122×1402`).
  - Copied Brad's comparison to `public/images/results/transformation-comparison-03.jpg` (`1122×1402`, `137.9 KB`) at full quality while preserving all original masters untouched.
  - Updated `mediaAssets.results` in `src/config/media.js` with accurate dimensions, `sourceMaster` paths, and descriptive `alt` text for all three comparisons.
- **Results & Transformations Section (`src/data/results.js`, `src/components/sections/Results.jsx`, `src/app/page.jsx`)**:
  - Created centralized data module `src/data/results.js` (`resultsContent` + `transformations`) grounded strictly in Joel Vassos's supplied Instagram captions (zero fabricated names, metrics, medical claims, or quotes), and aligned `src/data/testimonials.js` to re-export `transformations`.
  - Built pure Server Component `src/components/sections/Results.jsx` (`#results`) on `surface="dark"` (`#364e4f`) mounted directly below `<Process />` in `src/app/page.jsx`:
    - Desktop (`>=1024px`) alternating sequence: Row 1 `TEXT | IMAGE` (Anonymous Client — 3 months), Row 2 `IMAGE | TEXT` (Joel Vassos's personal controlled-growth transformation with distinct `COACH'S OWN TRANSFORMATION` pill badge), Row 3 `TEXT | IMAGE` (Brad — age 55, 119.7 kg → 99.9 kg / 19.8 kg lost in 8 months + verbatim quote).
    - Tablet & Mobile (`<1024px`) vertical stack preserving exact reading order: Image → Label → Heading → Description → Metrics → Quote.
    - Natural aspect ratios preserved (`0` cropping, subtle `BEFORE` / `AFTER` corner pills, no draggable slider over pre-combined assets).
- **Header Navigation Integration (`src/config/site.js`)**:
  - Added `{ label: 'Results', href: '/#results' }` to `siteConfig.navigation.primary` in exact order: `Home`, `About`, `Testimonials`, `Programs`, `Benefits`, `How It Works`, `Results`, `Contact` (shared by desktop and mobile Header; `FAQs` withheld until Phase 11, `Insights` remains absent from Header nav).
- Updated `docs/PROJECT_STATUS.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/WEBSITE_STRUCTURE.md`, `docs/DECISIONS_LOG.md`, `docs/homepage/README.md`, `docs/ASSET_INVENTORY.md`, and `docs/CHANGELOG.md`.

### Verified
- Verified `0` `.ts`/`.tsx` files in `src/` and clean production build (`npm run build` exit `0`, `/` static prerendered, `12 kB` route size, `118 kB` First Load JS; ESLint not configured in `package.json`).
- Live production-server browser QA via headless Google Chrome CDP across all 5 target viewports (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`) plus visual screenshot inspection (`1440×900` & `390×844`):
  - Verified exact 8 Header links, `Results` click closing menu + updating hash to `#results`, and clean floating Header clearance.
  - Verified all 3 transformation images loaded (`naturalWidth > 0`, `ratioDiff: 0` across all 5 viewports), alternating desktop sequence (`TEXT | IMAGE` → `IMAGE | TEXT` → `TEXT | IMAGE`), vertical mobile/tablet reading order, distinct coach-transformation badge, metrics wrapping, and Brad's verbatim quote.
  - Verified Hero/`#about`/`#testimonials`/`#programs`/`#benefits`/`#process` regression, `0` horizontal page overflow, `0` console errors, and `0` failed network requests.
  - *Note*: Built-in `webview_browser` subagent could not attach to a Hub window after a server restart; headless Chrome CDP against the live Next.js 15 production server provided full DOM, network, console, and screenshot verification.

## [0.9.0] — 2026-12-14 — Phase 9: Process / How It Works (`#process`) + Navigation Reconciliation
### Added & Changed
- **Four-Step Process / How It Works Section (`#process`)**:
  - Updated `src/data/process.js` with centralized provisional portfolio-demo copy (`processContent` + `processSteps`) for Joel Vassos: eyebrow `How It Works`, headline `A Clearer Path to Your Stronger Self.`, supporting copy, `Apply for 1:1 Coaching` CTA (`/#contact`), and four interactive steps (`Apply & Share Your Goals`, `Understand Your Starting Point`, `Build Your Coaching Plan`, `Train, Progress & Adapt`) without fabricating unverified deliverables or guarantees.
  - Built `src/components/sections/ProcessSteps.jsx` (Client Component implementing accessible WAI-ARIA `tablist`/`tab`/`tabpanel` with roving-tabindex `ArrowLeft`/`ArrowRight`/`Home`/`End` navigation, non-color-only active bottom border indicator, `min-h-[44px]` single-row mobile tabs, and `min-h` layout stabilization) and `src/components/sections/Process.jsx` (Server Component on warm-stone `#eff0e9` with subtle top divider below `#benefits`).
  - Added reduced-motion-safe `.process-panel-enter` (`180ms` subtle opacity/translate entrance) inside `@media (prefers-reduced-motion: no-preference)` in `src/app/globals.css`.
  - Mounted `<Process />` directly below `<CoachingBenefits />` in `src/app/page.jsx`.
- **Single-Page Header Navigation Reconciliation (`src/config/site.js`)**:
  - Updated `siteConfig.navigation.primary` to display only live implemented sections plus the preserved `Contact` CTA: `Home` (`/`), `About` (`/#about`), `Testimonials` (`/#testimonials`), `Programs` (`/#programs`), `Benefits` (`/#benefits`), `How It Works` (`/#process`), `Contact` (`/#contact`, active in Phase 12).
  - Removed `Insights` from Header navigation (desktop & mobile) while preserving all underlying Insights infrastructure (`content/insights/`, `src/lib/mdx.js`, `src/components/insights/`, `docs/insights/`).
  - Withheld unbuilt `Results` (`/#results`) and `FAQs` (`/#faq`) links until Phases 10 and 11 respectively.
- Updated `docs/PROJECT_STATUS.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/WEBSITE_STRUCTURE.md`, `docs/homepage/README.md`, `docs/DECISIONS_LOG.md`, and `docs/CHANGELOG.md` (including confirmed Phase 10–Final Phase roadmap).

### Verified
- Verified `0` `.ts`/`.tsx` files in `src/` and clean production build (`npm run build` exit `0`, `/` static prerendered, `11.9 kB` route size, `118 kB` First Load JS).
- Live production-server browser QA (`http://localhost:3005/`) across all 5 target viewports (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`):
  - Verified exact 7 reconciled Header links (`Insights`, `Results`, `FAQs` absent), `How It Works` → `/#process` navigation with clean floating Header clearance, and `Escape` close + focus restoration.
  - Verified Step 1 default active state, clicking Steps 2/3/4/1, `ArrowRight`/`ArrowLeft` keyboard switching, CTA `href="/#contact"`, two-column desktop and stacked tablet/mobile layouts, and single-row Step 1–4 tabs at `390×844` & `375×812`.
  - Verified Hero/`#about`/`#testimonials`/`#programs`/`#benefits` regression, `0` horizontal overflow, `0` console errors, and `0` failed network requests.
  - *Limitation*: `page.evaluate` and `prefers-reduced-motion` runtime emulation are unsupported in the sandboxed `webview_browser`; horizontal overflow was verified via bounding-box checks + screenshots, focus restoration via `Escape` → `Enter` functional test, and reduced-motion gating via CSS/build inspection.

## [0.8.7] — 2026-12-14 — Phase 8: Coaching Benefits / Why Work With Joel (`#benefits`) & New Video Preparation
### Added
- **New Video Asset Preparation (`assets/source/videos/IMG_0690.mp4` → `public/videos/coach-joel-benefits.mp4`)**:
  - Inspected untouched source master `assets/source/videos/IMG_0690.mp4` (`1440×1920`, `30 fps`, `71.57 s`, `31.71 MB` / `33,246,741` bytes, H.264 + AAC mono) via `ffprobe` and full-duration + 1-fps `39s–55s` contact sheets.
  - Selected `00:00:42`–`00:00:54` (`12.0 s`) for Joel's direct camera-facing presence, warm expression, clean background, and matching resting-arm loop boundary.
  - Encoded `public/videos/coach-joel-benefits.mp4` (`720×960`, 3:4 portrait, `30 fps`, H.264 High L4.0, `yuv420p`, `tv` range, `+faststart`, `~810 kbps`, **0 audio streams** via `-an`, `1.16 MB` / `1,215,359` bytes, **-96.34%** vs source) and extracted crisp poster `public/images/video-posters/coach-joel-benefits-poster.jpg` (`720×960`, `105 KB` / `107,762` bytes at `00:00:11.0` of production clip).
  - Registered `mediaAssets.videos.benefitsCoach` and `mediaAssets.coach.benefitsVideo` in `src/config/media.js` and documented full specs in `docs/ASSET_INVENTORY.md`.
- **Coaching Benefits / Why Work With Joel Section (`#benefits`)**:
  - Added centralized provisional copy in `siteConfig.benefits` (`src/config/site.js`): eyebrow `Why Work With Joel`, headline `Training With Direction Beats Guessing Alone`, and 4 distinct benefit cards (`Tailored To Your Goals`, `Clear Weekly Direction`, `Real Accountability`, `Coaching That Evolves With You`) with zero fabricated deliverables or guarantees.
  - Built `src/components/sections/BenefitsCoachVideo.jsx` (viewport-aware `IntersectionObserver` lazy loading & visibility pause/resume, muted looping `playsInline` playback, always-present portrait poster fallback, and `prefers-reduced-motion: reduce` video skip) and `src/components/sections/CoachingBenefits.jsx` (warm-stone `#eff0e9` section, white rounded container `max-w-[1080px]`, protruding central portrait video flanked by equal-height alternating dark-teal `#364e4f` and warm-neutral `#e8e2df` cards on desktop, 2×2 grid on tablet, and `Card 1 → Card 2 → Video → Card 3 → Card 4` single-column stack on mobile).
  - Mounted `<CoachingBenefits />` directly below `<Programs />` in `src/app/page.jsx`.
- Updated `docs/ASSET_INVENTORY.md`, `docs/homepage/README.md`, `docs/PROJECT_STATUS.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/WEBSITE_STRUCTURE.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/DECISIONS_LOG.md`, and `docs/CHANGELOG.md`.

### Verified
- Verified `0` `.ts`/`.tsx` files in `src/` and clean production build (`npm run build` exit `0`, `/` `11.3 kB` / `118 kB` First Load JS).
- Verified `ffprobe` on `public/videos/coach-joel-benefits.mp4` (`h264`, `720×960`, `yuv420p`, `30 fps`, `12.0 s`, `nb_streams: 1` / zero audio).
- Live production-server browser QA (`http://localhost:3005/`) across all 5 viewports (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`):
  - `1440×900` & `1024×768`: Exact card symmetry (`294×228.75` and `258.5×192` identical across all 4 cards), all cards cleanly inside the white container, only the central portrait video protruding above the white container, `0px` seam gap below `#programs`, `0` horizontal overflow.
  - `768×900`, `390×844`, `375×812`: Clean tablet 2×2 and mobile stacked layouts, exact `3:4` video aspect ratio (`0.750`), `0` horizontal overflow.
  - Single video request (`HTTP 206`) + poster (`HTTP 200`), lightweight regression confirmed Hero, `#about`, `#testimonials`, and `#programs` intact, `0` console errors, `0` failed network requests.
  - *Limitation*: `prefers-reduced-motion: reduce` runtime emulation and `page.evaluate` are unsupported in the sandboxed `webview_browser`; reduced-motion behavior verified via code and production build.

## [0.8.6] — 2026-12-14 — Phase 4.1: Programs Carousel Mobile Refinement & Navigation Bug Fix
### Changed & Fixed
- **Mobile Card Width & Next-Card Preview (`src/components/sections/ProgramsCarousel.jsx`)**:
  - Updated mobile (`<640px`) card width from `basis-[88%]` to `basis-[92%]` and track gap from `gap-4` (`16px`) to `gap-3` (`12px`), giving the primary card `92%` of the carousel viewport width (`301.75px` at `375px` with `14.25px` subtle next-card peek; `315.55px` at `390px` with `15.45px` subtle next-card peek) while preserving existing tablet (`768px`, `sm:basis-[82%] sm:gap-6`) and desktop (`1024px`/`1440px`, 2-card) layouts.
- **Carousel Navigation Synchronization & Slide-Skipping Fix (`src/components/sections/ProgramsCarousel.jsx`)**:
  - Identified root causes of inconsistent mobile/WebView slide skipping (`01 → 02 → 04 → 02`): (1) `handleScroll` fired mid-flight during programmatic `scrollTo({ behavior: 'smooth' })` and overwrote `startIndex` (with an early `140ms` fallback timer and `rafRef` early-return before timer reset), causing stale index calculations; (2) `targetNode.offsetLeft - track.offsetLeft` relied on rounded `offsetParent`-dependent integers without `position: relative` on the track and overshot `maxScrollLeft` on Slide 4; (3) `getNearestStartIndex()` compared `rect.left - trackRect.left` against `0` even for the clamped final slide; and (4) slides lacked `scroll-snap-stop: always`.
  - Replaced target calculation with live rendered `getBoundingClientRect()` positions clamped to `[0, maxScroll]`, aligned `getNearestStartIndex()` to compare `track.scrollLeft` against each slide's clamped target, added `programmaticTargetRef` + synchronous `activeIndexRef` to guard smooth scroll transitions (cleared immediately on user `touchstart`/`wheel`/`pointerdown`), added `relative` to the track, and added `snap-always` (`scroll-snap-stop: always`) to each slide.
- Updated `docs/homepage/README.md`, `docs/PROJECT_STATUS.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, and `docs/CHANGELOG.md`.

### Verified
- Live browser verification (`http://localhost:3005/#programs`) across all 5 target viewports with `0` console errors and `0` horizontal page overflow:
  - `375×812`: `92%` card (`301.75px`), `12px` gap, `14.25px` peek; complete 10-step navigation `01 / 04 → 02 / 04 → 03 / 04 → 04 / 04` (Next disabled) `→ 03 / 04 → 02 / 04 → 01 / 04` (Previous disabled).
  - `390×844`: `92%` card (`315.55px`), `12px` gap, `15.45px` peek; complete 10-step Next/Previous sequence, all 4 direct slide indicator buttons, horizontal scroll/swipe gesture, and pricing (`6 Months` `A$999`) + `Choose This Package` → `Package Selected` → `Clear selection` regression check.
  - `768×900`: Tablet layout preserved (`591.22px` card, `82%`, `24px` gap), `01 / 04 ↔ 02 / 04`.
  - `1024×768` & `1440×900`: 2-card desktop layout preserved (`452.5px` / `656.5px` per card), `01–02 / 04 → 02–03 / 04 → 03–04 / 04` (Next disabled) and back.
- *Limitation*: The external Open Mobile View tool was not accessible in this environment and was not directly tested.

## [0.8.5] — 2026-12-13 — Phase 8.5: Programs Section Refinement (Real 4-Package Carousel & Relevant Visuals)
### Changed & Added
- **Four Distinct Personalized Coaching Packages (`src/data/programs.js`)**:
  - Expanded `#programs` from 2 to 4 distinct coaching offers with clear `idealFor` customer positioning, tailored inclusions, and mathematically verified indicative AUD (`A$`) pricing:
    1. **1:1 Online Coaching** *(Verified Core Service)*: `1/3/6/12 Months` (`A$199`, `A$549`, `A$999`, `A$1,799`).
    2. **1:1 Personal Training** *(Proposed Demo — Subject to Location & Scheduling)*: `Single/4/8/12 Sessions` (`A$90`, `A$340`, `A$640`, `A$900`).
    3. **Custom Training Programme** *(Proposed Standalone Demo — No Ongoing Nutrition/1:1 Support)*: `4/8/12 Weeks` (`A$99`, `A$179`, `A$249`; `A$24.75` / `A$22.38` / `A$20.75/week`).
    4. **Hybrid Coaching** *(Proposed Combined Online + In-Person Demo)*: `1/3/6 Months` (`A$399`, `A$1,099`, `A$2,049`; `A$399` / `A$366.33` / `A$341.50/month`).
- **True 4-Card Horizontal Carousel (`src/components/sections/ProgramsCarousel.jsx`)**:
  - Refactored desktop (`>=1024px`) layout so all 4 cards live in one horizontal scroll-snap track displaying 2 complete cards at a time and advancing 1 card per click (`01–02 / 04` → `02–03 / 04` → `03–04 / 04`) with bounded endpoints preventing any empty trailing slide.
  - Preserved 1 primary card + peek of the next card across tablet (`768px`) and mobile (`390px`, `375px`) (`01 / 04` → `04 / 04`) with native touch swipe, keyboard-accessible `radiogroup` selectors (`grid-cols-3` for 3-option cards, `grid-cols-2 sm:grid-cols-4` for 4-option cards), and client-side selection handoff (`src/lib/selectedPackage.js`).
- **Service-Matched Local Imagery (`public/images/programs/`, `src/config/media.js`, `docs/ASSET_INVENTORY.md`)**:
  - Assigned Joel's clean gym photo (`coach-cable-bicep-curl-poster.jpg`, zero competing wall branding) to `1:1 Online Coaching`, and downloaded 3 verified free Unsplash License photos locally (`personal-training.jpg` by Vitaly Gariev, `custom-training-programme.jpg` by Jason Grant, `hybrid-coaching.jpg` by Marco Angelo) with full source URL, author, and license attribution recorded in `src/config/media.js` and `docs/ASSET_INVENTORY.md`.
- Updated `docs/ASSET_INVENTORY.md`, `docs/homepage/README.md`, `docs/PROJECT_STATUS.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/WEBSITE_STRUCTURE.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/DECISIONS_LOG.md`, `docs/DESIGN_SYSTEM.md`, and `docs/CHANGELOG.md`.

### Verified
- Verified zero `.ts`/`.tsx` files in `src/` and clean production build (`npm run build` exit `0`, `/` static prerendered, `10.4 kB` route size, `117 kB` First Load JS).
- Live production-server browser QA (`http://localhost:3005/`) across all 5 viewports (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`):
  - Verified desktop (`1440×900` & `1024×768`) 2-card view visibly scrolls horizontally across `01–02 / 04` → `02–03 / 04` → `03–04 / 04` with exact boundary disable states and zero empty slides.
  - Verified tablet (`768×900`) and mobile (`390×844`, `375×812`) 1-card + peek layout, `01 / 04` → `04 / 04` navigation, and `0` horizontal page overflow across all 5 viewports.
  - Verified all 4 package images HTTP `200`, all pricing/unit/savings updates, `ArrowRight` keyboard radio navigation, `Choose This Package` → `Package Selected` summary bar + `Clear selection`, Header/Hero/Ticker/About/Testimonials regression, `0` console errors, and `0` failed network requests (`46/46` OK).

## [0.8.0] — 2026-12-13 — Phase 8: Personalized Programs & Coaching Packages Section (`#programs`)
### Added
- **Centralized Coaching Packages Data & Selection Handoff (`src/data/programs.js`, `src/lib/selectedPackage.js`, `src/config/media.js`)**:
  - Inspected `https://trainer-sgs.framer.website/` `#programs` section across `1440×900`, `768×900`, `390×844`, and `375×812`.
  - Replaced the Phase 1 multi-route stub in `src/data/programs.js` with a centralized single-page coaching data module for Joel Vassos featuring two substantial offers: **1:1 Online Coaching** (verified core service; provisional AUD demo tiers `1/3/6/12 Months`: `A$199`, `A$549`, `A$999`, `A$1,799`) and **1:1 Personal Training** (proposed demo service awaiting coach confirmation of location, scheduling, and 60-minute session duration; provisional AUD demo packs `Single/4/8/12 Sessions`: `A$90`, `A$340`, `A$640`, `A$900`), plus `formatAud()` and `getPackageSelectionPayload()`.
  - Mapped authentic Phase 2.5 Joel Vassos posters in `mediaAssets.programs` (`coach-chest-fly-poster.jpg` and `coach-cable-bicep-curl-poster.jpg`) with zero stock photos or autoplaying card videos.
  - Added `src/lib/selectedPackage.js` (`sessionStorage` + `coach-rise:package-selected` event) to hand off the chosen service/package cleanly to the upcoming `#contact` application form without inventing a route or fake submission.
- **Interactive Programs Section (`src/components/sections/Programs.jsx`, `src/components/sections/ProgramsCarousel.jsx`, `src/app/globals.css`, `src/app/page.jsx`)**:
  - Built Server Component `Programs.jsx` (`#programs`) on `surface="dark"` (`#364e4f`) with a subtle `border-t border-ink-on-dark/12` divider directly below `<Testimonials />`.
  - Built Client Component `ProgramsCarousel.jsx` with native horizontal scroll-snap (`.programs-carousel-track`, `overscroll-behavior-x: contain`, `scroll-behavior: smooth` gated under `prefers-reduced-motion: no-preference`), reference-style `40×40px` `#212727` Prev/Next controls with focus redirection on disable, pill slide markers, WAI-ARIA `radiogroup` package selectors (click + arrow keys), live `tabular-nums` AUD total + effective unit price updates, `Choose This Package` → `Package Selected` summary bar with `Clear selection`, and understated illustrative pricing disclosure.
- Updated `docs/PROJECT_STATUS.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/WEBSITE_STRUCTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/DECISIONS_LOG.md`, `docs/homepage/README.md`, `docs/PROJECT_OVERVIEW.md`, and `docs/CHANGELOG.md`.

### Verified
- Verified zero `.ts`/`.tsx` files in `src/`.
- Production build (`npm run build`) exited with code `0` (`/` static prerendered, `10.1 kB` route size, `116 kB` First Load JS) and confirmed `.programs-carousel-track` reduced-motion CSS gating in the compiled bundle.
- Live production-server browser QA (`http://localhost:3005/`) across `1440×900`, `768×900`, `390×844`, and `375×812`:
  - Verified Header `Programs` link updates URL to `/#programs`, closes dropdown, and scrolls cleanly below `#testimonials` with `45.19px` clearance below the fixed floating Header pill on desktop.
  - Verified 2-card side-by-side desktop layout (`656.5px` each) and 1-card + peeking second card layout across `768×900`, `390×844`, and `375×812`, with `0` horizontal page overflow and both Joel poster images rendered cleanly.
  - Verified all 8 package options and exact `A$` totals/effective unit prices, `ArrowRight` keyboard radio navigation, `Choose This Package` → `Package Selected` summary bar + `Clear selection`, and Prev/Next carousel navigation (`01 / 02` ↔ `02 / 02`, including live horizontal scroll on `390×844`).
  - Verified Hero/HighlightsTicker/About/Testimonials/Header regression, `0` console errors, and `0` failed network requests (`21/21` OK).

## [0.7.0] — 2026-12-13 — Phase 7: Personalized Testimonials / Client Feedback Section (`#testimonials`)
### Added
- **Personalized Client Testimonials / Feedback Section (`src/components/sections/Testimonials.jsx`)**:
  - Inspected `https://trainer-sgs.framer.website/` `#stats` section and `#author` → `#programs` (`#eff0e9` → `#364e4f`) flat surface transition across `1440×900`, `768×900`, `390×844`, and `375×812`.
  - Added `siteConfig.testimonials` (`src/config/site.js`) populated with the four supplied real client messages from Joel Vassos's Instagram `Testimonials` highlight (`@coachvasso`), preserving verbatim `fullSourceText` records, keeping all client identities strictly anonymous, omitting unverified ratings/casual joke (`"10/10 yelp review lol"`) and unclear text (`"Pt is worth is so far"`), and documenting provisional publication permission pending Joel's confirmation.
  - Built pure Server Component `src/components/sections/Testimonials.jsx` (`#testimonials`) on the deep slate-teal (`#364e4f`) surface directly below `<About />` in `src/app/page.jsx`, combining a warm-stone (`#eff0e9`) featured quote (`Confidence & Independence`, `Oswald 700` display quote + geometric quote mark + anonymous attribution rail) with a 3-column dark-charcoal (`bg-ink/45`) supporting grid (`Strength & Programming`, stacked DM-inspired `Motivation & Accountability`, and `Coaching Experience`).
  - Added `Testimonials` (`/#testimonials`) to `siteConfig.navigation.primary` right after `About` and aligned `src/data/testimonials.js` with `siteConfig.testimonials`.
- Updated `docs/PROJECT_STATUS.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/WEBSITE_STRUCTURE.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/DECISIONS_LOG.md`, `docs/DESIGN_SYSTEM.md`, `docs/homepage/README.md`, `docs/PROJECT_OVERVIEW.md`, and `docs/CHANGELOG.md`.

### Verified
- Verified zero `.ts`/`.tsx` files in `src/`.
- Production build (`npm run build`) exited with code `0` (`/` static prerendered, `5.38 kB` route size, `112 kB` First Load JS).
- Live production-server browser QA (`http://localhost:3000/`) across `1440×900`, `768×900`, `390×844`, and `375×812`:
  - Verified Header `Testimonials` link updates URL to `/#testimonials`, closes dropdown, and scrolls cleanly with `44.33px` desktop / `25.86px–26.41px` tablet & mobile clearance below the fixed floating Header pill.
  - Verified `0px` seam gap below `#about`, balanced equal-height 3-column desktop cards (`420.70px`), clean single-column mobile/tablet stack, high-contrast legibility, and zero fabricated names, star ratings, or scores.
  - Verified Hero/HighlightsTicker/About/Header regression at `1440×900`, `0` horizontal overflow across all four viewports, `0` console errors, and `0` failed network requests (`50/50` OK).

## [0.6.0] — 2026-12-13 — Phase 6: Personalized Joel Vassos About Section (`#about`)
### Added
- **Personalized Coach Bio / About Section (`src/components/sections/About.jsx`, `src/components/sections/CoachSignature.jsx`)**:
  - Inspected `https://trainer-sgs.framer.website/` `#author` section across `1440×900`, `768×900`, and `390×844` (including its scroll-triggered SVG `stroke-dashoffset` signature draw).
  - Extracted a crisp portrait-framed still of Joel Vassos (`public/images/coach/joel-vassos-about.jpg`, `1200×1144`, `177 KB`) from untouched master `assets/source/videos/Trice push down.mp4` (`00:00:14.5`) and registered it in `mediaAssets.coach.aboutPortrait` (`src/config/media.js`).
  - Added provisional portfolio-demo coaching philosophy copy (`siteConfig.about`, Direction C — Balanced Coaching Philosophy, zero fabricated personal history/credentials) in `src/config/site.js`, and updated Header's `About` link to `/#about`.
  - Built `CoachSignature.jsx` rendering a custom 12-stroke monoline SVG signature-style treatment of `Joel Vassos` (`role="img"`, `aria-label="Joel Vassos"`), triggered once on viewport entry via `IntersectionObserver` (`data-state="idle"` → `"drawn"`), non-looping, with CSS `@media (prefers-reduced-motion: no-preference)` gating in `src/app/globals.css` so reduced-motion renders the complete static name immediately.
  - Mounted `<About />` directly below `<HighlightsTicker />` in `src/app/page.jsx` on the warm stone (`#eff0e9`) surface with 2-column desktop/tablet (`>=810px`, portrait left / copy right) and stacked mobile/768px (`<=809.98px`, copy first / portrait second) responsive layout.
- Updated `docs/homepage/README.md`, `docs/PROJECT_STATUS.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/WEBSITE_STRUCTURE.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/DECISIONS_LOG.md`, `docs/DESIGN_SYSTEM.md`, and `docs/CHANGELOG.md`.

### Verified
- Verified zero reference coach identity leaks (`Julian`, `Vance`, `NASM`, `samuelgsumo`, `samgosah`) and zero `.ts`/`.tsx` files in `src/`.
- Production build (`npm run build`) exited with code `0` (`/` static prerendered, `4.33 kB` route size, `111 kB` First Load JS) and confirmed `.signature-svg` reduced-motion gating in the compiled production CSS bundle.
- Live production-server browser QA (`http://localhost:3000/`) across `1440×900`, `768×900`, `390×844`, and `375×812`:
  - Verified Header `About` navigation updates URL to `/#about`, closes menu, and scrolls cleanly to `#about` directly below `#social-proof` with `0px` overlap.
  - Verified `joel-vassos-about.jpg` loaded HTTP `200`, crisp `1200×1144` aspect ratio, desktop 2-column and mobile/tablet stacked layouts, and readable typography.
  - Verified `Joel Vassos` signature transitions `data-state="idle"` → `"drawn"`, completes cleanly without looping, and fits cleanly at all 4 viewports without clipping or overlap.
  - Verified Hero/Ticker/Header regression, `0` horizontal overflow, `0` console errors, and `0` failed network requests (`37/37` OK).

## [0.5.1] — 2026-12-13 — Phase 5 (First Post-Hero Section): Coaching Highlights Ticker
### Added
- **First Post-Hero Section (`src/components/sections/HighlightsTicker.jsx`)**:
  - Inspected `https://trainer-sgs.framer.website/` immediately below the Hero and confirmed `#social-proof` (white scrolling ticker), `#stats` (rating & quote), and `#author` (coach bio) are three separate standalone sibling sections.
  - Implemented `#social-proof` as a full-bleed pure white (`#ffffff`, `84px` height, `24px 0` padding) scrolling strip directly below `<Hero />` in `src/app/page.jsx`, using `Geist 600` uppercase (`20px` desktop `>=1440px`, `16px` `<=1439px`) with `*` delimiters.
  - Added reusable `siteConfig.highlightsTicker` in `src/config/site.js` populated exclusively with 6 verified Joel Vassos 1:1 online coaching highlights (`1:1 Online Coaching`, `Muscle & Strength Focused`, `Sustainable Fat Loss`, `Tailored Training & Nutrition`, `Direct Coach Support`, `Coached by Joel Vassos`) — zero fabricated numbers, ratings, client counts, or credentials.
  - Refined marquee motion utilities in `src/app/globals.css` (`.marquee-track`, `.marquee-duplicate`, `.marquee-toggle`) to use compositor-only `translate3d(-50%, 0, 0)` gated strictly under `@media (prefers-reduced-motion: no-preference)`, hover/focus/toggle pause (`data-paused="true"`), `aria-hidden="true"` on the duplicate loop list, an unobtrusive keyboard-accessible WCAG 2.2.2 Pause/Play control, and a clean static wrapped layout under `prefers-reduced-motion: reduce`.
- **Single-Page Website Architecture Documentation**:
  - Recorded the mandatory single-page architecture decision (`D-14`), truthful ticker decision (`D-15`), pending application form decision (`Q-05`), and unverified `#stats` note (`Q-06`) across `docs/PROJECT_OVERVIEW.md`, `docs/DECISIONS_LOG.md`, `docs/WEBSITE_STRUCTURE.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/PROJECT_STATUS.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/DESIGN_SYSTEM.md`, `docs/homepage/README.md`, and `docs/CHANGELOG.md`.

### Verified
- Production build (`npm run build`) exited with code `0` (`/` static prerendered, `2.81 kB` route size, `109 kB` First Load JS).
- Live production-server browser QA (`http://localhost:3000/`) across `1440×900`, `768×900`, `390×844`, and `375×812`:
  - Verified `84px` strip height, `24px` vertical padding, pure white surface (`#ffffff`), `0px` gap/zero overlap below Hero, exact 6 verified items in primary `<ul>`, `aria-hidden="true"` on duplicate `<ul>`, and zero horizontal overflow on all 4 viewports.
  - Verified active CSS marquee translation and Pause/Play button state toggling (`data-paused` and dynamic `aria-label`) on `1440×900` and `390×844`.
  - Verified `prefers-reduced-motion: reduce` static fallback rules in the compiled production CSS bundle (runtime `emulateMedia` unsupported in `webview_browser`).
  - Verified basic Hero (`h1` + `/#contact` CTA) and Header floating pill dropdown open/close regression on `1440×900`, `0` console errors, and `0` failed network requests (`36/36` OK).

## [0.4.0] — 2026-12-12 — Phase 4: Homepage Hero
### Added
- **Homepage Hero (`src/components/sections/Hero.jsx`, `src/components/sections/HeroBackgroundVideo.jsx`)**:
  - Recreated the reference `https://trainer-sgs.framer.website/` full-viewport dark editorial Hero (`min-h-dvh`) tailored to **Joel Vassos** (`@coachvasso`, Online Fitness Coach).
  - Centralized Hero copy in `siteConfig.hero` (`src/config/site.js`) for reusable client swapping: 2-line indented positioning eyebrow (`Online Fitness Coach` / `1:1 Coaching · @coachvasso`), lead-in (`1:1 Online Fitness Coaching`), `<h1>` headline (`Build Muscle. Lose Fat. Get Stronger.`), value proposition copy, `©20 / 26` editorial stamp, primary `Button` CTA (`Apply for 1:1 Coaching` → `/#contact`), and edge-to-edge `JOEL VASSOS` Oswald display wordmark.
  - Wired single-source responsive video delivery via `mediaAssets.coach` (`src/config/media.js`): desktop (`>=810px`) loads only `/videos/coach-front-raises-hero.mp4` (`1280×738`, `object-[50%_26%]`) and mobile (`<=809.98px`) loads only `/videos/coach-triceps-pushdown.mp4` (`720×960`, `object-[32%_35%]`), layered over an immediate SSR `<picture>` poster (`fetchPriority="high"`) for fast LCP, zero CLS, and `prefers-reduced-motion: reduce` fallback (zero `<video>` mounted).
  - Applied calibrated multi-stop dark scrim overlays to tame overhead gym skylights while preserving Joel's clarity and strong text contrast.
  - Replaced the temporary Phase 2 preview in `src/app/page.jsx` with `<main id="main-content"><Hero /></main>`.
- Updated `docs/homepage/README.md`, `docs/PROJECT_STATUS.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/WEBSITE_STRUCTURE.md`, and `docs/CHANGELOG.md`.

### Verified
- Live headless Chrome inspection of `https://trainer-sgs.framer.website/` Hero across `1440×900`, `768×900`, `390×844`, and `375×812`.
- Production build (`npm run build`) exited with code `0` (`/` static prerendered, `817 B` route size, `107 kB` First Load JS).
- Live production-server browser QA (`http://127.0.0.1:3000/`) across `1440×900`, `768×900`, `390×844`, and `375×812`:
  - Verified exact single-source video requests per viewport (desktop only `coach-front-raises-hero.mp4`; tablet/mobile only `coach-triceps-pushdown.mp4`), `muted: true`, `readyState: 4`, active playback, and poster loading.
  - Visually verified beginning, middle, and end playback frames (`0.5s`, `8s`, `15s` desktop; `0.5s`, `7s`, `13s` mobile) confirming clean subject framing and zero awkward crops.
  - Verified `prefers-reduced-motion: reduce` mounts `0` `<video>` elements and displays the crisp SSR poster.
  - Verified CTA click (`/#contact` hash update), Header dropdown open/close regression (`8` links, `z-index: 50` above Hero), zero horizontal overflow (`scrollWidth === innerWidth` on all 4 viewports), `0` console errors, and `0` failed network requests.

## [0.3.0] — 2026-12-12 — Phase 3: Header & Navigation
### Added
- **Verified Coach Identity & Copywriting Direction**:
  - Updated `src/config/site.js` with verified details for **Joel Vassos** (`@coachvasso`, Online Fitness Coach, 1:1 online coaching, goals: build muscle, lose fat, get stronger) while keeping unverified fields (credentials, bio, direct contact email/phone, address, booking URL) as explicit placeholders.
  - Documented verified coach identity and mandatory copywriting guidelines for all future phases in `docs/PROJECT_OVERVIEW.md`.
- **Header & Navigation (`src/components/layout/Header.jsx`)**:
  - Implemented fixed top-left floating pill header (`182×44px` closed, `12px` radius, `padding: 6px 6px 6px 16px`, `16px` gap) matching the verified `https://trainer-sgs.framer.website/` layout across desktop (`x=40, y=40`), tablet (`768px`, `x=16, y=10`), and mobile (`390px`/`375px`, `x=16, y=10`).
  - Implemented uppercase `JOEL VASSOS` text wordmark (`Oswald 700 20px`) linking to `/` and `44×32px` morphing pill toggle button (`#212727` ↔ `#ffffff` inversion with `4px` horizontal pill indicator).
  - Implemented expandable dark charcoal (`#212727`, `16px` radius, `12px` padding) dropdown card with all 8 reference navigation destinations in exact order (`Home`, `Programs`, `Results`, `Process`, `About`, `FAQs`, `Insights`, `Contact`), `Geist 400` (`16px` mobile/tablet, `20px` desktop), hover/focus color transitions, and `aria-current="page"`.
  - Added reduced-motion-safe `.animate-nav-menu` dropdown entrance animation in `src/app/globals.css`.
  - Added full accessibility enhancements beyond the reference site: semantic `<header>` + `<nav aria-label="Primary">`, skip-to-main-content link, `aria-expanded` / `aria-controls` / dynamic `aria-label`, `Escape`-to-close with focus restoration to trigger button, click-outside dismissal (dimmed mobile backdrop preventing unwanted background taps; transparent on `tablet:`+), and close-on-link-click / route change.
  - Mounted `<Header />` globally in `src/app/layout.jsx` and added `id="main-content"` + temporary top padding offset on the Phase 2 preview `<Section>` in `src/app/page.jsx`.
  - Added `prefetch={false}` on dropdown `<Link>` items to avoid premature `404` RSC prefetch requests for `/insights` before Phase 7 is built.
- Updated `docs/PROJECT_OVERVIEW.md`, `docs/PROJECT_STATUS.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/FUNCTIONALITY_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/WEBSITE_STRUCTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/homepage/README.md`, and `docs/CHANGELOG.md`.

### Verified
- Live browser inspection of `https://trainer-sgs.framer.website/` header & navigation across `1440×900`, `768×900`, `390×844`, and `375×812`.
- Verified zero `.ts`/`.tsx` files in `src/`.
- Verified Next.js production build (`next build --turbopack`) exited with code `0` (`/` `120 kB` First Load JS).
- Verified live browser render at `http://localhost:3000` across `1440×900`, `768×900`, `390×844`, and `375×812`: exact reference pill & dropdown dimensions, fixed scroll behavior, hover states, click-outside/backdrop dismissal, hash link closing & URL update (`/#programs`, `/`), keyboard Tab/Enter/Space/`Escape` with focus restoration, zero clipping/overlap, zero horizontal overflow, `0` console errors, and `0` failed network requests (`27/27` OK after `prefetch={false}` fix).

## [0.2.5] — 2026-12-12 — Phase 2 (Design System & Shared Components) + Phase 2.5 (Coach Media Preparation)
### Added
- **Phase 2 — Reference Design System & Shared UI**:
  - Installed self-hosted SIL OFL font packages (`@fontsource/oswald`, `@fontsource/geist`, `@fontsource/roboto-mono`) and configured weights in `src/app/layout.jsx` (`Oswald` `600/700`, `Geist` `400/500/600/700`, `Roboto Mono` `400`).
  - Implemented all reference color, typography, radius, shadow, and breakpoint (`810px` tablet / `1440px` desktop) tokens in `src/app/globals.css` using Tailwind CSS v4 `@theme` (scoped with `source("../")`).
  - Added lightweight CSS motion utilities (`.animate-marquee`, `.btn-ref-bar`, `.btn-ref-padding`) with full `prefers-reduced-motion` support.
  - Created 5 foundational shared UI primitives in `src/components/ui/`: `Button.jsx` (reference `48px` bar-swap hover CTA), `Container.jsx`, `Section.jsx`, `Eyebrow.jsx`, and `SectionHeader.jsx`.
  - Added `outputFileTracingExcludes` for `./assets/**/*` and `./public/videos/**/*` in `next.config.mjs` to keep build tracing lean.
  - Replaced `src/app/page.jsx` with a temporary Phase 2 Design System & Shared Components verification preview.
- **Phase 2.5 — Coach Media Preparation**:
  - Inspected all 5 newly supplied source videos in `assets/source/videos/` (`Front raises .mp4`, `Flies.mp4`, `Trice push down.mp4`, `Cable bicep curl.mp4`, `IMG_0561.mp4`) plus additional reserve clip `Chest flies.mp4` via `ffprobe` and full-duration contact sheets.
  - Encoded 5 web-optimized muted H.264 MP4s (`faststart`, 72%–93% size reduction) in `public/videos/`:
    - `coach-front-raises-hero.mp4` (`1280×738`, `16.0 s`, `2.06 MB`, source `00:00:08–00:00:24`)
    - `coach-chest-fly.mp4` (`720×960`, `14.0 s`, `1.61 MB`, source `00:00:08–00:00:22`)
    - `coach-triceps-pushdown.mp4` (`720×960`, `14.01 s`, `1.25 MB`, source `00:00:09–00:00:23`)
    - `coach-cable-bicep-curl.mp4` (`720×960`, `14.0 s`, `1.33 MB`, source `00:00:08–00:00:22`)
    - `coach-incline-dumbbell-raises.mp4` (`720×830`, `14.0 s`, `1.13 MB`, source `00:00:06–00:00:20`)
  - Generated 5 representative poster frames in `public/images/video-posters/`.
  - Updated `src/config/media.js` and `docs/ASSET_INVENTORY.md` with full specifications, timecodes, placement recommendations, and Hero candidate evaluation.
  - Preserved all original master files untouched in `assets/source/videos/`.
- Updated `docs/DESIGN_SYSTEM.md`, `docs/ASSET_INVENTORY.md`, `docs/PROJECT_STATUS.md`, `docs/IMPLEMENTATION_PLAN.md`, and `docs/CHANGELOG.md`.

### Verified
- Live browser inspection of `https://trainer-sgs.framer.website/` across `1440×900`, `768×900`, `390×844`, and `375×812`.
- Verified zero `.ts`/`.tsx` files in `src/`.
- Verified Next.js production build (`next build --turbopack`) exited with code `0` and static routes `/`, `/_not-found`, `/icon.svg`.
- Verified live browser render at `http://localhost:3000`: self-hosted `Oswald`, `Geist`, and `Roboto Mono` fonts returned HTTP `200`; zero horizontal overflow across `1440×900`, `768×900`, `390×844`, and `375×812`; caught and fixed a `Button.jsx` hover z-index & text-inversion bug, then re-verified both primary and secondary CTA hover states cleanly; `0` console errors and `0` failed network requests (`32/32` HTTP `200`).
- Verified all 5 Phase 2.5 production videos (`ffprobe` + visual inspection of all 5 posters and beginning/middle/end frame strips) and confirmed all original masters remain untouched.

## [0.1.0] — 2026-12-09 — Phase 1: Technical Foundation
### Added
- Initialized Git repository and scaffolded Next.js 15 App Router (`package.json`, `next.config.mjs`, `postcss.config.mjs`, `jsconfig.json`, `.gitignore`) using JavaScript & JSX only (zero TypeScript) and Tailwind CSS v4 (`@tailwindcss/postcss`).
- Preserved untouched original coach media masters in `assets/source/`:
  - `assets/source/videos/trainer-video-02-clean.mp4` (`720×1280`, 14.21 s, `11.64 MB`)
  - `assets/source/images/transformation-comparison-01-original.jpg` (`640×640`)
  - `assets/source/images/transformation-comparison-02-original.jpg` (`640×640`)
- Generated web-optimized muted H.264 MP4 (`public/videos/coach-training-cable-pushdown.mp4`, `1.45 MB`, audio stripped, `faststart`), poster frame (`public/images/coach/coach-training-cable-pushdown-poster.jpg`), and organized transformation images under `public/images/results/`.
- Created reusable configuration modules (`src/config/site.js`, `src/config/media.js`, `src/config/forms.js`) separating fitness-coach identity from Coach Rise agency attribution.
- Created structured data modules (`src/data/programs.js` covering all 6 routes, `src/data/testimonials.js`, `src/data/faqs.js`, `src/data/process.js`).
- Created local MDX foundation (`src/lib/mdx.js` + `content/insights/welcome-foundation-sample.mdx`).
- Created root layout (`src/app/layout.jsx`), Tailwind v4 baseline tokens (`src/app/globals.css`), app icon (`src/app/icon.svg`), and minimal Phase 1 verification shell (`src/app/page.jsx`).
- Created `docs/ASSET_INVENTORY.md` and updated `docs/DECISIONS_LOG.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/WEBSITE_STRUCTURE.md`, `docs/PROJECT_OVERVIEW.md`, `docs/DESIGN_SYSTEM.md`, `docs/FUNCTIONALITY_STATUS.md`, and `docs/PROJECT_STATUS.md`.

### Verified
- Verified zero `.ts`, `.tsx`, or `tsconfig.json` files exist in the project.
- Verified `src/lib/mdx.js` parses local MDX frontmatter cleanly via Node.
- Verified `npm run build` succeeds with exit code 0 and zero warnings.
- Verified live browser render at `http://localhost:3000` on desktop (`1440×900`) and mobile (`390×844`): Tailwind styles loaded, zero horizontal overflow, 0 console errors, and 0 failed network requests (`200` on all assets including `/icon.svg`).

## [0.5.0] — 2026-12-07 — Phase 0.5: Project Foundation & Living Documentation System
### Added
- Created project directory `C:\Users\R.F\.gemini\antigravity\scratch\coach-rise-trainer`.
- Created root `AGENTS.md` with permanent AI agent rules (JS/JSX only, Next.js App Router, Tailwind CSS exclusively, local MDX, no premature backend/integrations, living documentation workflow, and browser verification requirement).
- Created core documentation files in `docs/`:
  - `PROJECT_OVERVIEW.md`
  - `PROJECT_STATUS.md`
  - `DESIGN_SYSTEM.md`
  - `WEBSITE_STRUCTURE.md`
  - `IMPLEMENTATION_PLAN.md`
  - `DECISIONS_LOG.md`
  - `FUNCTIONALITY_STATUS.md`
  - `KNOWN_ISSUES.md`
  - `CHANGELOG.md`
- Created dedicated section documentation folders:
  - `docs/homepage/README.md`
  - `docs/programs/README.md`
  - `docs/insights/README.md`
  - `docs/legal/README.md`

### Verified
- Reference site lead-generation, form DOM, and Cal.com audit completed on `https://trainer-sgs.framer.website/`.
- No application code or external integrations added in this phase.
