# Website Structure & Architecture

## Current Repository Structure (Through Phase 4 — Homepage Hero)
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
│   └── insights/                      # Local MDX blog articles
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
│   │   ├── programs/
│   │   ├── results/
│   │   └── video-posters/             # Phase 2.5 poster frames for web videos
│   └── videos/                        # Phase 2.5 web-optimized muted H.264 MP4s
└── src/
    ├── app/
    │   ├── globals.css                # Tailwind CSS v4 + semantic @theme tokens + motion utilities
    │   ├── icon.svg
    │   ├── layout.jsx                 # Root layout, self-hosted fonts, global <Header />, default metadata
    │   └── page.jsx                   # Homepage (Phase 4 <Hero />; remaining sections added in Phase 5)
    ├── components/
    │   ├── insights/                  # Planned Phase 7
    │   ├── layout/
    │   │   └── Header.jsx             # Phase 3 floating pill header & accessible dropdown menu
    │   ├── programs/                  # Planned Phase 6
    │   ├── sections/                  # Homepage sections (Phase 4 & 5)
    │   │   ├── Hero.jsx               # Phase 4 full-viewport editorial Hero (Server Component)
    │   │   └── HeroBackgroundVideo.jsx # Phase 4 single-source responsive video layer (Client Component)
    │   └── ui/                        # Phase 2 shared UI primitives
    │       ├── Button.jsx
    │       ├── Container.jsx
    │       ├── Eyebrow.jsx
    │       ├── Section.jsx
    │       └── SectionHeader.jsx
    ├── config/
    │   ├── forms.js                   # Approved inquiry & newsletter form schemas
    │   ├── media.js                   # Centralized media asset registry
    │   └── site.js                    # Joel Vassos identity, Coach Rise attribution, nav, contact, booking
    ├── data/
    │   ├── faqs.js                    # FAQ items
    │   ├── process.js                 # 4-step coaching process items
    │   ├── programs.js                # 6 program definitions
    │   └── testimonials.js            # Rating, featured testimonial, transformation comparisons
    └── lib/
        └── mdx.js                     # Local MDX reader (fs + gray-matter)
```

## Primary Navigation Map (Implemented in Phase 3 — `src/components/layout/Header.jsx`)
Matches `https://trainer-sgs.framer.website/` exact order and destinations (`siteConfig.navigation.primary`):
1. `Home` → `/`
2. `Programs` → `/#programs`
3. `Results` → `/#results`
4. `Process` → `/#process`
5. `About` → `/#author`
6. `FAQs` → `/#faq`
7. `Insights` → `/insights`
8. `Contact` → `/#contact`

## Route Map (From Reference Site Audit)

| Route | Purpose | Implementation Status |
| :--- | :--- | :--- |
| `/` | Homepage (Phase 4 Hero complete; remaining sections in Phase 5) | In Progress (Phase 4 Hero Complete) |
| `/programs/1-on-1-personal-training` | Program detail page | Planned (Phase 6) |
| `/programs/online-coaching` | Program detail page | Planned (Phase 6) |
| `/programs/12-week-strength-build` | Program detail page | Planned (Phase 6) |
| `/programs/body-recomposition-program` | Program detail page | Planned (Phase 6) |
| `/programs/athletic-conditioning` | Program detail page | Planned (Phase 6) |
| `/programs/transformation-program` | Program detail page | Planned (Phase 6) |
| `/insights` | Blog / Insights index | Planned (Phase 7) |
| `/insights/[slug]` | Individual MDX article + newsletter signup | Planned (Phase 7) |
| `/legal/privacy-policy` | Privacy policy page | Planned (Phase 8) |
| `/legal/terms-of-service` | Terms of service page | Planned (Phase 8) |
| `/not-found` (`404`) | Custom 404 page | Planned (Phase 8) |
