# Homepage Sections Documentation

Tracks section-by-section implementation and browser verification for `/` (`src/app/page.jsx`).

## Section Inventory (Top to Bottom)

| # | Section | Anchor ID | Key Elements (From Reference Audit) | Status | Verified |
| :-: | :--- | :--- | :--- | :--- | :---: |
| 1 | **Header Navigation** | — | Floating pill (`JOEL VASSOS` → `/`, `44×32px` morphing toggle) + accessible dark dropdown updated in Phase 11 (`Home`, `About`, `Testimonials`, `Programs`, `Benefits`, `How It Works`, `Results`, `FAQs`, `Contact`; `Insights` removed from nav) (`src/components/layout/Header.jsx`) | **Complete** | **Yes** |
| 2 | **Hero / Banner** | — | Full-viewport dark editorial Hero (`min-h-dvh`), responsive coach video + SSR `<picture>` poster + reduced-motion fallback, indented positioning eyebrow, `Build Muscle. Lose Fat. Get Stronger.` H1, `©20/26` stamp, value prop, primary CTA (`Apply for 1:1 Coaching` → `/#contact`), edge-to-edge `JOEL VASSOS` wordmark (`src/components/sections/Hero.jsx`, `HeroBackgroundVideo.jsx`) | **Complete** | **Yes** |
| 3 | **Coaching Highlights Ticker** | `#social-proof` | Full-bleed pure white (`#ffffff`, `84px`) scrolling strip of 6 verified Joel Vassos 1:1 coaching highlights, CSS compositor marquee, hover/focus pause + WCAG 2.2.2 Pause/Play toggle, reduced-motion static wrap (`src/components/sections/HighlightsTicker.jsx`) | **Complete** | **Yes** |
| 4 | **Your Coach (About)** | `#about` | Warm stone (`#eff0e9`) 2-column editorial bio (`src/components/sections/About.jsx`): authentic Joel Vassos portrait (`joel-vassos-about.jpg`), `YOUR COACH` H2, personalized animated `Joel Vassos` monoline SVG signature (`CoachSignature.jsx`), provisional coaching philosophy copy (`siteConfig.about`) | **Complete** | **Yes** |
| 5 | **Client Testimonials / Feedback** | `#testimonials` | Deep slate-teal (`#364e4f`) Server Component (`src/components/sections/Testimonials.jsx`): `REAL WORDS. REAL PROGRESS.` editorial header, warm-stone (`#eff0e9`) featured quote (`Confidence & Independence`), and 3-column anonymous supporting grid (`Strength & Programming`, stacked DM-thread `Motivation & Accountability`, `Coaching Experience`) sourced from Joel's Instagram Testimonials highlight (`siteConfig.testimonials`) | **Complete** | **Yes** |
| 6 | **Programs & Coaching Packages** | `#programs` | Deep slate-teal (`#364e4f`) interactive single-page 4-package carousel (`src/components/sections/Programs.jsx`, `ProgramsCarousel.jsx`): `COACHING PROGRAMS BUILT AROUND YOU`, 4 distinct offers (`1:1 Online Coaching` verified core service + `1:1 Personal Training`, `Custom Training Programme`, `Hybrid Coaching` proposed demo offers), real horizontal scroll-snap carousel (`01–02 / 04` → `03–04 / 04` desktop, `01 / 04` → `04 / 04` tablet/mobile), `40×40px` Prev/Next controls + 4 slide markers, WAI-ARIA `radiogroup` package selectors, live indicative AUD (`A$`) pricing, CTA handoff summary (`src/lib/selectedPackage.js`), and illustrative pricing disclosure | **Complete** | **Yes** |
| 7 | **Coaching Benefits / Why Work With Joel** | `#benefits` | Warm-stone (`#eff0e9`) section recreating reference `#process` layout (`CoachingBenefits.jsx`, `BenefitsCoachVideo.jsx`): `TRAINING WITH DIRECTION BEATS GUESSING ALONE`, white rounded container (`max-w-[1080px]`), central muted portrait video (`coach-joel-benefits.mp4` + poster), and 4 alternating dark-teal/warm-neutral benefit cards (`Tailored To Your Goals`, `Clear Weekly Direction`, `Real Accountability`, `Coaching That Evolves With You`) | **Complete** | **Yes** |
| 8 | **Process / How It Works** | `#process` | Warm-stone (`#eff0e9`) 2-column desktop / stacked tablet & mobile 4-step interactive coaching journey (`Process.jsx`, `ProcessSteps.jsx`, `src/data/process.js`): `A CLEARER PATH TO YOUR STRONGER SELF.`, `Apply for 1:1 Coaching` CTA (`/#contact`), WAI-ARIA `tablist`/`tab`/`tabpanel` Step 1–4 selectors | **Complete** | **Yes** |
| 9 | **Results & Transformations** | `#results` | Dark slate-teal (`#364e4f`) alternating-row editorial showcase (`Results.jsx`, `src/data/results.js`) with all 3 supplied pre-combined comparisons: Anonymous Client (3 months, `TEXT \| IMAGE`), Joel Vassos personal controlled growth (`IMAGE \| TEXT`, distinct coach badge), and Brad (55, 19.8 kg lost in 8 months + verbatim quote, `TEXT \| IMAGE`) | **Complete** | **Yes** |
| 10 | **FAQs** | `#faq` | Warm-stone (`#eff0e9`) centered white-card accordion (`FAQ.jsx`, `FAQAccordion.jsx`, `src/data/faqs.js`): 7 provisional Joel Vassos 1:1 online coaching Q&As (item 1 open by default, single-open, semantic `<h3> > <button>`, `aria-expanded`/`aria-controls`/`hidden`, reduced-motion safe) + `"Still have questions?"` secondary CTA (`/#contact`) | **Complete** | **Yes** |
| 11 | **Contact / Apply for Coaching** | `#contact` | Dark slate-teal (`#364e4f`) 2-column editorial Contact section (`Contact.jsx`, `CoachingApplicationForm.jsx`, `src/config/forms.js`): sticky intro + `@coachvasso` Instagram link on left; elevated warm-stone (`#eff0e9`) 17-field 1:1 Online Coaching Application Form on right with live `#programs` selected-plan sync (`selectedPackage.js`), 4 structured groups, conditional fields, accessible validation, and demo-only `APPLICATION RECEIVED` confirmation (`docs/homepage/contact.md`) | **Complete** | **Yes** |
| 12 | **Footer** | — | Global warm-stone (`#eff0e9`) `<footer>` (`Footer.jsx`, `BackToTopButton.jsx` in `src/app/layout.jsx`): `Joel Vassos — Online Fitness Coach` + concise description, 8 verified internal anchor links (`Home`, `About`, `Testimonials`, `Programs`, `Benefits`, `How It Works`, `Results`, `Contact`), verified `@coachvasso` Instagram link, reduced-motion-safe `Back to top` button, full-width `JOEL VASSOS` wordmark, dynamic copyright (`© [Year] Joel Vassos. All rights reserved.`), and mandatory `Designed & Developed by Coach Rise` studio credit | **Complete** | **Yes** |

## Phase 4 — Homepage Hero Details
- **Components**:
  - `src/components/sections/Hero.jsx` (Server Component): Semantic `<section>`, SSR `<picture>` poster fallback (`fetchPriority="high"`), calibrated dark scrims (taming overhead gym skylights), foreground editorial layout, primary `Button` CTA, and edge-to-edge `JOEL VASSOS` display wordmark.
  - `src/components/sections/HeroBackgroundVideo.jsx` (Client Component): Evaluates `(min-width: 810px)` and `(prefers-reduced-motion: reduce)` so only **one** video is ever requested/decoded; renders `null` under reduced motion so the SSR poster remains visible with zero video bandwidth.
- **Content & Copy (`siteConfig.hero` in `src/config/site.js`)**:
  - Eyebrow: `Online Fitness Coach` / `1:1 Coaching · @coachvasso`
  - Lead-in: `1:1 Online Fitness Coaching`
  - `<h1>` Headline: `Build Muscle. Lose Fat. Get Stronger.`
  - Supporting Copy: `Work directly with Joel Vassos through structured 1:1 online coaching built around your training, nutrition, and long-term progress.`
  - Year Stamp: `©20 / 26`
  - Primary CTA: `Apply for 1:1 Coaching` → `/#contact` (temporary in-page anchor until Phase 5 `#contact` section and Phase 9 verified application/booking destination)
  - Bottom Edge-to-Edge Wordmark: `JOEL VASSOS`
- **Media Selection (`mediaAssets.coach` in `src/config/media.js`)**:
  - Desktop (`>=810px`): `/videos/coach-front-raises-hero.mp4` (`1280×738`, `16.0s`, muted, `object-[50%_26%]`) + `/images/video-posters/coach-front-raises-hero-poster.jpg`
  - Mobile (`<=809.98px`): `/videos/coach-triceps-pushdown.mp4` (`720×960`, `14.01s`, muted, `object-[32%_35%]`) + `/images/video-posters/coach-triceps-pushdown-poster.jpg`
- **Responsive Behavior**:
  - Desktop (`1440×900`): 3-column middle editorial row (offer left, `©20/26` center, value prop + fit-width CTA right) above edge-to-edge `JOEL VASSOS`.
  - Tablet (`768×900`) & Mobile (`390×844`, `375×812`): Vertical stacked editorial flow matching Framer's `<=809.98px` breakpoint (indented eyebrow below fixed Header pill, left offer, right-aligned `©20/26`, left value prop + full-width `max-w-[340px]` CTA, edge-to-edge `JOEL VASSOS`).

## Phase 5 — First Post-Hero Section (`#social-proof` Coaching Highlights Ticker)
- **Structural Finding**: Reference inspection confirmed that `#social-proof` (white ticker strip), `#stats` (rating + quote), and `#author` (coach bio) are **three separate standalone sections**. Per Phase 5 scope rules, only `#social-proof` was implemented in this phase.
- **Component**: `src/components/sections/HighlightsTicker.jsx` (minimal Client Component solely for the WCAG 2.2.2 Pause/Play state toggle; zero animation libraries).
- **Content & Truthfulness (`siteConfig.highlightsTicker` in `src/config/site.js`)**:
  - Replaced the reference's 7 unverified numerical metrics (`200+ men coached`, `4.9/5`, `8 weeks`, `90% retention`, `10,000+ sessions`, `certified & insured`, `in-person`) with 6 truthful, verified Joel Vassos 1:1 online coaching highlights:
    1. `1:1 Online Coaching`
    2. `Muscle & Strength Focused`
    3. `Sustainable Fat Loss`
    4. `Tailored Training & Nutrition`
    5. `Direct Coach Support`
    6. `Coached by Joel Vassos`
- **Visual & Responsive Spec**:
  - Full-bleed pure white (`bg-surface`, `#ffffff`), `py-6` (`24px` top/bottom), `84px` total height across `1440×900`, `768×900`, `390×844`, and `375×812` with `0px` gap from the Hero.
  - `Geist 600` (`font-semibold`), uppercase, `leading-[1.4]`, `tracking-[-0.02em]`, `20px` on desktop (`>=1440px`) and `16px` on `<=1439px`, separated by `*` delimiters.
- **Interaction & Accessibility**:
  - Compositor-only CSS `translate3d(-50%, 0, 0)` loop (`32s linear infinite`) enabled exclusively inside `@media (prefers-reduced-motion: no-preference)`.
  - Pauses on hover, `focus-within`, or clicking the unobtrusive keyboard-accessible Pause/Play toggle at the right edge (`data-paused="true"`).
  - Duplicate track uses `aria-hidden="true"` so screen readers announce the 6 items once.
  - Under `prefers-reduced-motion: reduce`, hides the duplicate track and toggle button and wraps the 6 primary items statically so all content remains visible without clipping.

## Phase 6 — Personalized Coach Bio / About Section (`#about`)
- **Components**:
  - `src/components/sections/About.jsx` (Server Component): Uses shared `<Section id="about" surface="light" containerSize="default">` (`#eff0e9` warm stone surface) transitioning cleanly from the pure white `#social-proof` ticker.
  - `src/components/sections/CoachSignature.jsx` (Client Component): Lightweight monoline SVG signature-style treatment of `Joel Vassos` (`12` sequential `pathLength="1"` strokes), triggered once on viewport entry via `IntersectionObserver` (`threshold: 0.25`, non-looping). Exposed to assistive technology via `role="img"` and `aria-label="Joel Vassos"`.
- **Content & Copy (`siteConfig.about` in `src/config/site.js`)**:
  - **Status**: Provisional portfolio-demo copy (Direction C — Balanced Coaching Philosophy) pending Joel Vassos's review and approval. Zero fabricated personal history, years of experience, credentials, or client statistics.
  - Heading: `Your Coach` (`YOUR COACH` in `Oswald 700`)
  - Animated signature-style name: `Joel Vassos` (decorative brand lettering, not a claim of Joel's handwritten signature)
  - Identity lockup: `JOEL VASSOS` (`Oswald 700` `<h3>`) + `Online Fitness Coach · 1:1 Training & Nutrition · @coachvasso`
  - Lead: `Structure beats guesswork. Consistency beats motivation.`
  - 3 concise paragraphs covering purposeful training + practical nutrition, hands-on 1:1 adjustments vs. generic templates, and long-term accountability/habits.
- **Image Selection (`mediaAssets.coach.aboutPortrait` in `src/config/media.js`)**:
  - `public/images/coach/joel-vassos-about.jpg` (`1200×1144`, `177 KB`, `aspect-[1200/1144]`, `object-position: 46% 24%`, `rounded-[16px]`).
  - Extracted from untouched master `assets/source/videos/Trice push down.mp4` (`00:00:14.5`) for clean lighting, zero bystanders, and natural forward-right gaze toward the copy column on desktop.
- **Animation & Reduced Motion (`src/app/globals.css`)**:
  - Base `.signature-path` renders static (`stroke-dashoffset: 0; opacity: 1`) so SSR and `prefers-reduced-motion: reduce` display the complete name immediately.
  - Draw animation (`@keyframes signature-draw`, staggered `0ms–2620ms`, `~3.0s` total) is enabled exclusively inside `@media (prefers-reduced-motion: no-preference)`.
- **Responsive Behavior**:
  - Desktop (`1440×900`) & Tablet (`>=810px`): 2-column horizontal split (`gap-12 desktop:gap-20`), portrait on left (`flex-1`), copy column on right (`max-w-[600px]`).
  - `768×900`, Mobile (`390×844`), and Small Mobile (`375×812`) (`<=809.98px`): Vertical stack (`gap-12`), text column first (`order-1`), full-width portrait second (`order-2`), signature scaled cleanly (`212px` → `236px` → `254px`).

## Phase 7 — Personalized Client Testimonials / Feedback Section (`#testimonials`)
- **Component**: `src/components/sections/Testimonials.jsx` (pure Server Component — zero client JS, full reduced-motion safety by default). Uses `<Section id="testimonials" surface="dark" containerSize="default" className="scroll-mt-4">`.
- **Visual Direction & Placement**:
  - Placed immediately below `<About />` (`#eff0e9`) on the deep slate-teal (`#364e4f`) surface, recreating the reference site's signature `#eff0e9` → `#364e4f` flat horizontal color transition without reproducing the reference's unverified `4.9/5` rating counter.
  - Combines a commanding warm-stone (`#eff0e9`) featured editorial testimonial (`Oswald 700` uppercase quote + geometric double-quote mark + anonymous attribution rail with `4px` electric-blue accent bar) with a balanced 3-column dark-charcoal (`bg-ink/45`, `border-ink-on-dark/12`, `rounded-[16px]`) supporting grid.
  - Multi-message client thread (Testimonial A) uses stacked left-accented blocks to evoke authentic direct messages without fabricating chat screenshots.
- **Content & Privacy (`siteConfig.testimonials` in `src/config/site.js`)**:
  - **Source**: Four real client-message excerpts from Joel Vassos's Instagram `Testimonials` highlight (`@coachvasso`).
  - **Anonymity & Integrity**: Zero invented names, avatars, star ratings, aggregate scores, or numerical transformation claims.
  - **Provisional Status**: Portfolio demonstration — final publication and reproduction permission await Joel Vassos's confirmation.
  - **Selected Hierarchy & Light Edits**:
    1. *Featured — Testimonial B (`Confidence & Independence`)*: Verbatim original 2-paragraph message.
    2. *Supporting 1 — Testimonial C (`Strength & Programming`)*: Verbatim wording + final period.
    3. *Supporting 2 — Testimonial A (`Motivation & Accountability`)*: Shortened to 4 clear consecutive excerpts with terminal periods; omitted casual joke (`"10/10 yelp review lol"`), filler (`"No joke"`), and unclear phrase (`"Pt is worth is so far"`). Full verbatim source text preserved in `siteConfig.testimonials`.
    4. *Supporting 3 — Testimonial D (`Coaching Experience`)*: Verbatim client wording + one comma and final period for readability.
- **Responsive & Anchor QA**:
  - Verified on `1440×900`, `768×900`, `390×844`, and `375×812`: `0px` seam gap below `#about`, `0` horizontal overflow, balanced equal-height 3-column desktop cards (`420.70px`), clean single-column stack on `<=809.98px`, and Header `/#testimonials` anchor scroll with generous clearance below the fixed floating pill (`44.33px` desktop / `25.86px–26.41px` tablet & mobile).

## Phase 8 / 8.5 — Personalized Programs & Coaching Packages Section (`#programs`)
- **Components & Modules**:
  - `src/components/sections/Programs.jsx` (Server Component): Uses `<Section id="programs" surface="dark" containerSize="default" className="border-t border-ink-on-dark/12 scroll-mt-4">` directly below `<Testimonials />` in `src/app/page.jsx`.
  - `src/components/sections/ProgramsCarousel.jsx` (Client Component): True 4-card native horizontal scroll-snap carousel (`.programs-carousel-track`) showing 2 complete cards simultaneously on desktop (`>=1024px`, advancing 1 card at a time across `01–02 / 04` → `02–03 / 04` → `03–04 / 04` with zero empty trailing slide) and 1 primary card + peek of next card on tablet/mobile (`<=1023px`, `01 / 04` → `04 / 04`). Includes `40×40px` `#212727` Prev/Next buttons with focus redirection when an end button disables, 4 pill slide markers, WAI-ARIA `radiogroup` package selectors with arrow-key navigation, live `tabular-nums` indicative AUD (`A$`) pricing readout, CTA selection summary bar, and polite screen-reader live region.
  - `src/data/programs.js`: Centralized single source of truth for all 4 coaching offers, `idealFor` customer positioning, package tiers, indicative AUD (`A$`) prices, effective unit prices, savings calculations, inclusions, disclosures, and `formatAud()` helper.
  - `src/lib/selectedPackage.js`: Reusable client-side handoff store (`sessionStorage` + `coach-rise:package-selected` custom event) prepared for the future `#contact` application form without inventing a route or fake submission.
- **Four Distinct Coaching Packages & Provisional AUD Pricing**:
  - **01 — 1:1 Online Coaching** *(Verified core service; provisional demo pricing)*:
    - `1 Month`: `A$199` (`A$199/month`)
    - `3 Months` *(Popular Choice, default)*: `A$549` (`A$183/month`, Save `A$48` vs 1-month rate)
    - `6 Months` *(Longer-Term)*: `A$999` (`A$166.50/month`, Save `A$195` vs 1-month rate)
    - `12 Months`: `A$1,799` (`A$149.92/month`, Save `A$589` vs 1-month rate)
  - **02 — 1:1 Personal Training** *(Proposed demo service awaiting Joel's confirmation of availability, location, and 60-minute session duration; provisional demo pricing)*:
    - `Single Session`: `A$90` (`A$90/session`)
    - `4 Sessions` *(default)*: `A$340` (`A$85/session`, Save `A$20` vs single sessions)
    - `8 Sessions`: `A$640` (`A$80/session`, Save `A$80` vs single sessions)
    - `12 Sessions`: `A$900` (`A$75/session`, Save `A$180` vs single sessions)
  - **03 — Custom Training Programme** *(Proposed standalone demo programme — no ongoing nutrition coaching or continuous 1:1 messaging; provisional demo pricing)*:
    - `4 Weeks`: `A$99` (`A$24.75/week`)
    - `8 Weeks` *(default)*: `A$179` (`A$22.38/week`, Save `A$19` vs 4-week rate)
    - `12 Weeks`: `A$249` (`A$20.75/week`, Save `A$48` vs 4-week rate)
  - **04 — Hybrid Coaching** *(Proposed combined online + in-person demo service awaiting Joel's confirmation of session frequency, location, and availability; provisional demo pricing)*:
    - `1 Month`: `A$399` (`A$399/month`)
    - `3 Months` *(default)*: `A$1,099` (`A$366.33/month`, Save `A$98` vs 1-month rate)
    - `6 Months`: `A$2,049` (`A$341.50/month`, Save `A$345` vs 1-month rate)
  - **Disclosure**: `"Illustrative pricing for demonstration. Final packages, availability and rates are subject to coach confirmation."`
- **Service-Matched Local Media (`mediaAssets.programs` in `src/config/media.js`, full credits in `docs/ASSET_INVENTORY.md`)**:
  - `1:1 Online Coaching`: `/images/video-posters/coach-cable-bicep-curl-poster.jpg` (authentic Joel Vassos gym photo, zero competing wall branding).
  - `1:1 Personal Training`: `/images/programs/personal-training.jpg` (Vitaly Gariev, Unsplash License — 1-on-1 barbell coaching scene).
  - `Custom Training Programme`: `/images/programs/custom-training-programme.jpg` (Jason Grant, Unsplash License — dark slate-teal progressive dumbbell rack).
  - `Hybrid Coaching`: `/images/programs/hybrid-coaching.jpg` (Marco Angelo, Unsplash License — workout timer tablet on gym floor with kettlebell & conditioning equipment).
- **Responsive & Interactive QA (5 Viewports — Updated Phase 4.1)**:
  - **Mobile Card Width & Preview Refinement**: Updated mobile (`<640px`) slide sizing in `ProgramsCarousel.jsx` from `basis-[88%]` + `gap-4` (`16px`) to `basis-[92%]` + `gap-3` (`12px`) with `snap-always` (`scroll-snap-stop: always`), giving the primary card `92%` of the carousel viewport width (`301.75px` on `375px` with `14.25px` subtle next-card peek; `315.55px` on `390px` with `15.45px` subtle next-card peek) while preserving existing tablet (`768px`, `82%` + `24px` gap) and desktop (`1024px`/`1440px`, 2-card) layouts.
  - **Navigation Synchronization & Slide-Skipping Fix**: Replaced `targetNode.offsetLeft - track.offsetLeft` (unclamped, `offsetParent`-dependent integer offset) with live rendered `getBoundingClientRect()` scroll-target calculation clamped to `[0, maxScroll]`, matched `getNearestStartIndex()` against each slide's clamped scroll target, added a programmatic scroll lock (`programmaticTargetRef`) + synchronous `activeIndexRef` so mid-flight `scroll` events and early debounce timers never overwrite `startIndex` during smooth scrolling, cleared the lock immediately on user `touchstart`/`wheel`/`pointerdown`, and added `snap-always` to prevent slide skipping.
  - **Verified Viewports (`0` console errors, `0` horizontal overflow)**:
    - `375×812`: `01 / 04` → `02 / 04` → `03 / 04` → `04 / 04` (Next disabled) → `03 / 04` → `02 / 04` → `01 / 04` (Previous disabled); `92%` card (`301.75px`) + `14.25px` peek.
    - `390×844`: Full 10-step Next/Previous sequence, all 4 direct slide indicators, horizontal scroll/swipe gesture, and Card 1 pricing (`6 Months` `A$999`) + `Choose This Package` → `Package Selected` → `Clear selection` regression check; `92%` card (`315.55px`) + `15.45px` peek.
    - `768×900`: Tablet layout preserved (`591.22px` card, `82%` + `24px` gap), `01 / 04` ↔ `02 / 04`.
    - `1024×768` & `1440×900`: 2-card desktop layout preserved (`452.5px` / `656.5px` per card), `01–02 / 04` → `02–03 / 04` → `03–04 / 04` (Next disabled) and back.
  - *Note*: The separate external Open Mobile View tool was not accessible in this environment and remains for user spot-checking.

## Phase 8 — Coaching Benefits / Why Work With Joel (`#benefits`)
- **Components & Config**:
  - `src/components/sections/CoachingBenefits.jsx` (Server Component): Uses `<Section id="benefits" surface="light" containerSize="default" className="scroll-mt-4">` (`#eff0e9` warm-stone surface) directly below `<Programs />` (`#364e4f`) for a crisp flat surface transition.
  - `src/components/sections/BenefitsCoachVideo.jsx` (Client Component): Single viewport-aware portrait video player using `mediaAssets.videos.benefitsCoach` (`/videos/coach-joel-benefits.mp4`, `720×960`, `12.0 s`, `0` audio streams, `1.16 MB`) + always-present poster `<img>` (`/images/video-posters/coach-joel-benefits-poster.jpg`, `105 KB`). Defers `<video>` mount until within `250px` of viewport (`IntersectionObserver`), pauses when out of view, falls back cleanly to the poster if autoplay is blocked, and skips `<video>` entirely when `prefers-reduced-motion: reduce` matches.
  - `siteConfig.benefits` (`src/config/site.js`): Centralized provisional portfolio-demo copy awaiting Joel Vassos's review (zero unverified deliverables, check-in frequencies, or result guarantees).
- **Final Copy (`siteConfig.benefits`)**:
  - Eyebrow: `Why Work With Joel`
  - Headline (`<h2>`): `Training With Direction Beats Guessing Alone`
  - Card 1 (`dark` `#364e4f`): **Tailored To Your Goals** — *"Your training and nutrition are built around your body, schedule, and starting point — not a recycled template made for someone else."*
  - Card 2 (`warm` `#e8e2df`): **Clear Weekly Direction** — *"Walk into every session knowing what to train and why it matters, without second-guessing your split, exercises, or priorities."*
  - Card 3 (`warm` `#e8e2df`): **Real Accountability** — *"When work gets busy or motivation drops, having a coach in your corner helps you stay consistent instead of starting over."*
  - Card 4 (`dark` `#364e4f`): **Coaching That Evolves With You** — *"As your strength improves and your routine shifts, your plan adapts with practical adjustments so you keep progressing long term."*
- **Responsive Layout & QA (5 Viewports — `0` console errors, `0` failed requests, `0` horizontal overflow)**:
  - **Desktop (`1440×900` & `1024×768`)**: 3-column grid inside `max-w-[1080px]` white rounded container (`rounded-[16px]`). All 4 benefit cards sit cleanly inside the white container with identical heights (`294×228.75px` at `1440px`, `258.5×192px` at `1024px`), while only Joel's central portrait video (`364×536px` / `316×476px`) protrudes above the top edge (`22.5px` / `48px`) and aligns flush at the bottom.
  - **Tablet (`768×900`)**: Centered `3:4` portrait video (`320×426.66px`) above a balanced 2×2 diagonal checkerboard card grid (`328.5px` wide per card).
  - **Mobile (`390×844` & `375×812`)**: Single-column stack (`Card 1 → Card 2 → Portrait Video 3:4 → Card 3 → Card 4`) preserving logical reading order and alternating dark/warm card separation with zero duplicate video elements (`311×414.66px` / `296×394.66px` video).
  - **Playback & Network**: Verified single `GET /videos/coach-joel-benefits.mp4` (`HTTP 206`) and `GET /images/video-posters/coach-joel-benefits-poster.jpg` (`HTTP 200`), `0px` seam gap below `#programs`, and lightweight Hero/`#about`/`#testimonials`/`#programs` regression. *(`prefers-reduced-motion` runtime emulation unsupported in sandboxed `webview_browser`; verified via code & build.)*

## Phase 9 — Process / How It Works (`#process`) + Navigation Reconciliation
- **Components & Data**:
  - `src/components/sections/Process.jsx` (Server Component): Uses `<Section id="process" surface="light" containerSize="default" className="border-t border-ink/10 scroll-mt-6 tablet:scroll-mt-8">` directly below `<CoachingBenefits />` in `src/app/page.jsx`.
  - `src/components/sections/ProcessSteps.jsx` (Client Component): Accessible WAI-ARIA `tablist`/`tab`/`tabpanel` four-step switcher. Step 1 is selected by default on SSR and initial render; supports click activation and roving-tabindex keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`) with selection following focus. Selected state pairs high-contrast charcoal (`bg-ink text-ink-on-dark`) with a non-color-only bottom indicator border (`after:border-b-2 after:border-accent-soft`) and visible electric-blue focus ring (`focus-visible:outline-accent`). All four panels render in the DOM (`hidden` on inactive panels, `tabIndex={0}` on active panel) with a subtle `180ms` entrance fade (`.process-panel-enter`) gated inside `@media (prefers-reduced-motion: no-preference)`.
  - `src/data/process.js`: Centralized provisional portfolio-demo copy (`processContent` + `processSteps`) awaiting Joel Vassos's confirmation (zero fabricated strategy call, response-time SLA, check-in schedule, app, or outcome guarantees).
- **Final Copy (`src/data/process.js`)**:
  - Eyebrow: `How It Works`
  - Headline (`<h2>`): `A Clearer Path to Your Stronger Self.`
  - Supporting Copy: `From your first application to a more structured approach to training, every step has a purpose.`
  - CTA: `Apply for 1:1 Coaching` → `/#contact` (planned future Contact anchor; becomes active in Phase 12)
  - **Step 1 — Apply & Share Your Goals**: *"Tell Joel what you want to achieve, where you are right now, and what you want to change about your training."*
  - **Step 2 — Understand Your Starting Point**: *"Your current training routine, experience, lifestyle, schedule, and goals help establish the right direction for your coaching."*
  - **Step 3 — Build Your Coaching Plan**: *"Your training and nutrition approach is structured around your individual needs, priorities, and available time."*
  - **Step 4 — Train, Progress & Adapt**: *"Put your plan into action, stay focused on your goals, and make practical adjustments as your needs and progress evolve."*
- **Navigation Reconciliation (`src/config/site.js`)**:
  - Active Header links (`siteConfig.navigation.primary`): `Home` (`/`), `About` (`/#about`), `Testimonials` (`/#testimonials`), `Programs` (`/#programs`), `Benefits` (`/#benefits`), `How It Works` (`/#process`), `Contact` (`/#contact`, preserved planned CTA destination).
  - Removed `Insights` from Header navigation while retaining `content/insights/`, `src/lib/mdx.js`, `src/components/insights/`, and `docs/insights/` intact.
  - Omitted `Results` (`/#results`) and `FAQs` (`/#faq`) until Phases 10 and 11 respectively so no future navigation item points to a nonexistent section.
- **Responsive Layout & QA (5 Viewports — `0` console errors, `0` failed requests, `0` horizontal overflow)**:
  - **Desktop (`1440×900` & `1024×768`)**: Balanced 2-column grid (`lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]`, `lg:gap-12 desktop:gap-20`), fit-width CTA on left, 4 inline step pills + active panel on right.
  - **Tablet (`768×900`) & Mobile (`390×844`, `375×812`)**: Vertical stack (`headline → supporting copy → full-width CTA → 4-column single-row Step 1–4 pills → active step panel`), `min-h-[44px]` touch targets, zero clipping/overlap, and clean floating Header clearance after clicking `How It Works`.

## Phase 10 — Results & Transformations (`#results`) + Results Navigation Integration
- **Components & Data**:
  - `src/components/sections/Results.jsx` (pure Server Component — zero client JS, full reduced-motion safety by default): Uses `<Section id="results" surface="dark" containerSize="default" className="scroll-mt-6 tablet:scroll-mt-8">` (`#364e4f` dark slate-teal) directly below `<Process />` (`#eff0e9`) in `src/app/page.jsx`.
  - `src/data/results.js`: Centralized source-derived transformation entries (`resultsContent` + `transformations`), with `src/data/testimonials.js` re-exporting `transformations` to avoid duplicate definitions.
- **Section Copy & Three Transformation Rows (`src/data/results.js`)**:
  - Eyebrow: `REAL PROGRESS` | Headline (`<h2>`): `RESULTS THAT SPEAK FOR THEMSELVES.` | Supporting line: `Real training journeys. Consistent effort. Progress built over time.`
  - **Row 1 — Anonymous Client (`TEXT | IMAGE` desktop)**: `CLIENT TRANSFORMATION` — `THREE MONTHS. A REMARKABLE TRANSFORMATION.` — `transformation-comparison-01.jpg` (`640×640`), metric `3 MONTHS`, identity intentionally withheld, no fabricated weight/body-fat metrics or testimonial quote.
  - **Row 2 — Joel Vassos (`IMAGE | TEXT` desktop)**: Visually/semantically distinguished pill badge `COACH'S OWN TRANSFORMATION` — `THE COACH'S OWN JOURNEY.` — `transformation-comparison-02.jpg` (`640×640`), controlled growth phase copy, zero invented stats or quotes.
  - **Row 3 — Brad (`TEXT | IMAGE` desktop)**: `CLIENT TRANSFORMATION` — `19.8 KG LOST IN EIGHT MONTHS.` — `transformation-comparison-03.jpg` (`1122×1402`, natural 4:5 portrait framing with zero cropping), metrics `55 YEARS OLD`, `19.8 KG LOST`, `8 MONTHS`, verbatim caption quote `"It was so simple and not once did I feel out of my comfort zone."` — `— Brad` (no medical claims).
- **Image Integrity & Framing**:
  - All three pre-combined comparisons render at their exact natural aspect ratios (`ratioDiff: 0` across all 5 viewports) inside consistent rounded dark frames (`rounded-[16px]`, `border-ink-on-dark/15`) with subtle `BEFORE` / `AFTER` corner pills and no draggable slider.
- **Navigation & Responsive QA (5 Viewports via headless Chrome CDP — `0` console errors, `0` failed requests, `0` horizontal overflow)**:
  - Added `Results` (`/#results`) to `siteConfig.navigation.primary` in exact order (`Home`, `About`, `Testimonials`, `Programs`, `Benefits`, `How It Works`, `Results`, `Contact`).
  - Verified desktop (`1440×900`, `1024×768`) alternating sequence (`TEXT | IMAGE` → `IMAGE | TEXT` → `TEXT | IMAGE`), tablet/mobile (`768×900`, `390×844`, `375×812`) vertical stack (Image → Label → Heading → Description → Metrics → Quote), menu close + `#results` anchor clearance, and Hero/`#about`/`#testimonials`/`#programs`/`#benefits`/`#process` regression.

## Phase 11 — Frequently Asked Questions (`#faq`) + FAQ Navigation Integration
- **Components & Data**:
  - `src/components/sections/FAQ.jsx` (Server Component): Uses `<Section id="faq" surface="light" containerSize="default" className="scroll-mt-6 tablet:scroll-mt-8">` (`#eff0e9` warm off-white) directly below `<Results />` (`#364e4f`, `0px` seam gap) in `src/app/page.jsx`, matching the Framer reference's centered narrow editorial column (`max-w-[680px]`), uppercase `Oswald 700` display heading, and `"Still have questions?"` secondary CTA (`Get In Touch` → `/#contact`).
  - `src/components/sections/FAQAccordion.jsx` (Client Component): Single-open accessible accordion (Question 1 expanded by default) with pure white `16px`-radius cards (`gap-3 tablet:gap-4`), semantic `<h3> > <button type="button">` triggers, `aria-expanded` / `aria-controls` / stable unique panel IDs, `hidden` on collapsed panels, crisp `+` / `−` toggle pill, visible electric-blue focus ring, and reduced-motion-gated `.faq-panel-enter` entrance in `src/app/globals.css`.
  - `src/data/faqs.js`: Centralized provisional portfolio-demo copy (`faqContent` + `faqs`) containing 7 tailored 1:1 online coaching Q&As (inclusions, beginners, experienced lifters, muscle/fat-loss goals, gym/equipment setup, busy schedules, ongoing adaptation + getting started) with zero fabricated operational policies, guarantees, or credentials.
- **Navigation & Responsive QA (5 Viewports via headless Chrome CDP — `0` console errors, `0` failed requests, `0` horizontal overflow, `0` duplicate IDs)**:
  - Added `FAQs` (`/#faq`) to `siteConfig.navigation.primary` (`src/config/site.js`) in exact 9-item order (`Home`, `About`, `Testimonials`, `Programs`, `Benefits`, `How It Works`, `Results`, `FAQs`, `Contact`; `Insights` remains absent).
  - Verified all 5 viewports (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`) with screenshots, comfortable tap targets (`64px–75px`), single-open click & Spacebar keyboard transitions, `prefers-reduced-motion: reduce` (`animationName: "none"`), Header `FAQs` anchor clearance (`+98px` desktop, `+69px` mobile), Escape focus restoration, and Hero–Results regression.

## Final Phase — Responsive Footer (`<footer>`)
- **Components & Config**:
  - `src/components/layout/Footer.jsx` (Server Component) & `src/components/layout/BackToTopButton.jsx` (Client Component), mounted globally in `src/app/layout.jsx` after `{children}` so `<footer>` is a top-level `contentinfo` landmark.
  - Centralized content in `siteConfig.footer` and `siteConfig.agency` (`src/config/site.js`).
- **Design & Content**:
  - **Surface Transition**: Hard horizontal transition from `#contact` (`#364e4f`) to warm stone (`#eff0e9`, `bg-background text-ink`), matching the Framer reference's surface alternation and visual hierarchy.
  - **Coach Identity & Description**: `Online Fitness Coach` + `JOEL VASSOS` (`Oswald 700`) + concise description of 1:1 online coaching for building muscle, losing fat, and getting stronger through structured training programming and practical nutrition guidance (zero invented claims).
  - **Internal Navigation**: Concise 2×4 grid of 8 verified existing destinations (`Home` `/`, `About` `/#about`, `Testimonials` `/#testimonials`, `Programs` `/#programs`, `Benefits` `/#benefits`, `How It Works` `/#process`, `Results` `/#results`, `Contact` `/#contact`) inside `<nav aria-label="Footer">`.
  - **Verified Social & Back-to-Top**: Verified Instagram `@coachvasso` (`https://www.instagram.com/coachvasso/`, `target="_blank"`, `rel="noopener noreferrer"`, Framer-inspired dark rounded-square icon badge) + semantic `<button type="button">` `Back to top` scrolling to `y = 0` with `prefers-reduced-motion: reduce` support (`behavior: 'auto'`).
  - **Contact Placeholders & Legal Links**: Placeholder Email/WhatsApp/Location are intentionally not repeated in the Footer (already presented with demo disclosure in `#contact` directly above, and zero placeholder `mailto:`/`tel:`/`wa.me` links exist in the Footer). `/legal/privacy-policy` and `/legal/terms-of-service` remain omitted until implemented.
  - **Editorial Wordmark, Copyright & Agency Credit**: Full-width `JOEL VASSOS` display wordmark bookending the Hero, followed by a hairline divider (`border-ink/12`) separating the dynamic copyright (`© [Current Year] Joel Vassos. All rights reserved.`) and the mandatory studio credit (`Designed & Developed by Coach Rise` with `3px` electric-blue accent pill, rendered as plain text while `siteConfig.agency.url` is empty).
- **Responsive & Interactive QA (5 Viewports — `0` console errors, `0` failed requests, `0` horizontal overflow)**:
  - Verified across `1440×900`, `1024×768`, `768×900`, `390×844`, and `375×812` via headless Chrome CDP with screenshots: `0px` seam gap from `#contact`, `0px` wordmark overflow, `>=40px` nav link height, `44px` Instagram & Back-to-Top tap targets, working anchor navigation (`#programs`), working `Back to top` (normal + `prefers-reduced-motion: reduce`), and keyboard focusability.

## Updating This Folder
As each section is implemented in Phases 4–5, add detailed component notes here (or in dedicated `docs/homepage/<section>.md` files when a section has complex interactive state like the comparison slider or contact form) and update the status table above only after browser verification.
