# Website Structure & Architecture

## Current Repository Structure (Through Phase 9 — Process / How It Works + Navigation Reconciliation)
```text
coach-rise-trainer/
├── AGENTS.md
├── package.json
├── next.config.mjs
├── postcss.config.mjs
├── jsconfig.json
├── .gitignore
├── assets/
│   └── source/                        # Untouched original user-supplied masters (not served publicly)
│       ├── images/
│       └── videos/                    # Original coach video masters (untouched)
├── content/
│   └── insights/                      # Local MDX template capability (unused in Joel's single-page site)
│       └── welcome-foundation-sample.mdx
├── docs/
│   ├── ASSET_INVENTORY.md
│   ├── CHANGELOG.md
│   ├── DECISIONS_LOG.md
│   ├── DESIGN_SYSTEM.md
│   ├── FUNCTIONALITY_STATUS.md
│   ├── IMPLEMENTATION_PLAN.md
│   ├── KNOWN_ISSUES.md
│   ├── PROJECT_OVERVIEW.md
│   ├── PROJECT_STATUS.md
│   ├── WEBSITE_STRUCTURE.md
│   ├── homepage/README.md
│   ├── insights/README.md
│   ├── legal/README.md
│   └── programs/README.md
├── public/
│   ├── images/
│   │   ├── coach/
│   │   ├── general/
│   │   ├── programs/                  # Local service-matched package imagery (Unsplash License, downloaded locally)
│   │   │   ├── custom-training-programme.jpg
│   │   │   ├── hybrid-coaching.jpg
│   │   │   └── personal-training.jpg
│   │   ├── results/
│   │   └── video-posters/             # Phase 2.5 poster frames for web videos
│   └── videos/                        # Phase 2.5 web-optimized muted H.264 MP4s
└── src/
    ├── app/
    │   ├── globals.css                # Tailwind CSS v4 + semantic @theme tokens + motion utilities
    │   ├── icon.svg
    │   ├── layout.jsx                 # Root layout, self-hosted fonts, global <Header />, default metadata
    │   └── page.jsx                   # Single-page homepage (<Hero /> + <HighlightsTicker /> + <About /> + <Testimonials /> + <Programs /> + <CoachingBenefits /> + <Process />)
    ├── components/
    │   ├── insights/                  # Optional template folder (retained intact; not exposed in Header nav)
    │   ├── layout/
    │   │   └── Header.jsx             # Phase 3 floating pill header & accessible dropdown menu (reconciled Phase 9)
    │   ├── programs/                  # Optional template folder (no separate routes in single-page site)
    │   ├── sections/                  # Single-page homepage sections (Phase 4–9+)
    │   │   ├── About.jsx              # Phase 6 personalized Joel Vassos Coach Bio / About (`#about`)
    │   │   ├── BenefitsCoachVideo.jsx # Phase 8 viewport-aware muted portrait coach video for `#benefits` (Client Component)
    │   │   ├── CoachSignature.jsx     # Phase 6 animated monoline `Joel Vassos` SVG signature (Client Component)
    │   │   ├── CoachingBenefits.jsx   # Phase 8 Why Work With Joel section (`#benefits`, Server Component)
    │   │   ├── Hero.jsx               # Phase 4 full-viewport editorial Hero (Server Component)
    │   │   ├── HeroBackgroundVideo.jsx # Phase 4 single-source responsive video layer (Client Component)
    │   │   ├── HighlightsTicker.jsx   # Phase 5 full-bleed white Coaching Highlights Ticker (`#social-proof`)
    │   │   ├── Process.jsx            # Phase 9 four-step Process / How It Works section (`#process`, Server Component)
    │   │   ├── ProcessSteps.jsx       # Phase 9 accessible WAI-ARIA Step 1–4 tabs & panel switcher (Client Component)
    │   │   ├── Programs.jsx           # Phase 8 personalized Coaching Packages section (`#programs`, Server Component)
    │   │   ├── ProgramsCarousel.jsx   # Phase 8 interactive scroll-snap carousel & AUD package selector (Client Component)
    │   │   └── Testimonials.jsx       # Phase 7 personalized anonymous Client Feedback section (`#testimonials`)
    │   └── ui/                        # Phase 2 shared UI primitives
    │       ├── Button.jsx
    │       ├── Container.jsx
    │       ├── Eyebrow.jsx
    │       ├── Section.jsx
    │       └── SectionHeader.jsx
    ├── config/
    │   ├── forms.js                   # Approved inquiry & newsletter form schemas
    │   ├── media.js                   # Centralized media asset registry
    │   └── site.js                    # Joel Vassos identity, Hero, Ticker, About & Testimonials copy, nav
    ├── data/
    │   ├── faqs.js                    # FAQ items
    │   ├── process.js                 # 4-step coaching process items
    │   ├── programs.js                # Centralized coaching services, package tiers, provisional AUD prices & inclusions
    │   └── testimonials.js            # Rating, featured testimonial, transformation comparisons
    └── lib/
        ├── mdx.js                     # Local MDX reader (template capability; unused on single-page site)
        └── selectedPackage.js         # Client-side package selection handoff store for future `#contact` form
```

## Single-Page Website Architecture & Navigation Map
**Mandatory Architecture (D-14)**: The final website for Joel Vassos is a **single-page website** on `/`, composed of vertically stacked sections navigated via anchor links.

### Current Homepage Section Stack (`src/app/page.jsx`)
1. `<Hero />` — Full-viewport dark editorial banner (`min-h-dvh`) — **Complete & Verified (Phase 4)**
2. `<HighlightsTicker />` (`#social-proof`) — Full-bleed white (`#ffffff`, `84px`) scrolling coaching highlights strip — **Complete & Verified (Phase 5)**
3. `<About />` (`#about`) — Warm stone (`#eff0e9`) personalized Joel Vassos coach bio with authentic portrait & animated `Joel Vassos` signature — **Complete & Verified (Phase 6)**
4. `<Testimonials />` (`#testimonials`) — Deep slate-teal (`#364e4f`) personalized client feedback section with warm-stone featured quote + 3 anonymous supporting cards — **Complete & Verified (Phase 7)**
5. `<Programs />` (`#programs`) — Deep slate-teal (`#364e4f`, separated by subtle `border-t border-ink-on-dark/12`) interactive coaching services carousel & provisional AUD (`A$`) package selector with reusable handoff state (`src/lib/selectedPackage.js`) — **Complete & Verified (Phase 8)**
6. `<CoachingBenefits />` (`#benefits`) — Warm stone (`#eff0e9`) Why Work With Joel section with centered `Oswald 700` headline, white rounded container (`max-w-[1080px]`), central muted looping portrait video (`coach-joel-benefits.mp4` + poster), and 4 alternating dark-teal/warm-neutral benefit cards — **Complete & Verified (Phase 8)**
7. `<Process />` (`#process`) — Warm stone (`#eff0e9`, subtle `border-t border-ink/10` divider) four-step Process / How It Works section with left editorial headline, supporting copy, `Apply for 1:1 Coaching` CTA (`/#contact`), and right interactive WAI-ARIA Step 1–4 tabs (`ProcessSteps.jsx`) — **Complete & Verified (Phase 9)**
8. *(Confirmed remaining phases: Phase 10 Results & Transformations `#results`, Phase 11 FAQ `#faq`, Phase 12 Contact / Apply for Coaching `#contact`, Phase 13 Footer, Final Phase Website-Wide QA & Polish.)*

### Primary Navigation Map (`src/components/layout/Header.jsx`)
Reconciled in Phase 9 (`siteConfig.navigation.primary`) to show only implemented sections plus the preserved Contact CTA (with `Insights` removed from Header navigation while keeping its MDX infrastructure intact):

**Currently Active (Phase 9):**
1. `Home` → `/`
2. `About` → `/#about` *(Live)*
3. `Testimonials` → `/#testimonials` *(Live)*
4. `Programs` → `/#programs` *(Live)*
5. `Benefits` → `/#benefits` *(Live)*
6. `How It Works` → `/#process` *(Live — added Phase 9)*
7. `Contact` → `/#contact` *(Preserved CTA destination — target becomes active in Phase 12)*

**Planned Final Navigation Additions (Added Only When Implemented):**
- `Results` → `/#results` *(Phase 10)*
- `FAQs` → `/#faq` *(Phase 11)*

## Route Map (Updated for Single-Page Architecture)

| Route | Purpose | Implementation Status |
| :--- | :--- | :--- |
| `/` | Single-page homepage (Hero + `#social-proof` Ticker complete; remaining sections added one at a time) | In Progress |
| Dedicated Application Page *(Optional — Undecided)* | Only if chosen over an embedded homepage `#contact` application form (see `DECISIONS_LOG.md` Q-05) | Pending Decision |
| `/legal/privacy-policy`, `/legal/terms-of-service`, `404` | Optional legal/utility routes if needed before launch | Deferred |
| `/programs/[slug]`, `/insights`, `/insights/[slug]` | Not planned for Joel Vassos's single-page website (retained only as optional template architecture) | Superseded by Single-Page Decision (D-14) |
