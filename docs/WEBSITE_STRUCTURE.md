# Website Structure & Architecture

## Current Repository Structure (Phase 1 — Technical Foundation)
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
│       │   ├── transformation-comparison-01-original.jpg
│       │   └── transformation-comparison-02-original.jpg
│       └── videos/
│           └── trainer-video-02-clean.mp4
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
│   │   │   └── coach-training-cable-pushdown-poster.jpg
│   │   ├── general/
│   │   ├── programs/
│   │   └── results/
│   │       ├── transformation-comparison-01.jpg
│   │       └── transformation-comparison-02.jpg
│   └── videos/
│       └── coach-training-cable-pushdown.mp4
└── src/
    ├── app/
    │   ├── globals.css                # Tailwind CSS v4 + semantic @theme tokens
    │   ├── layout.jsx                 # Root layout & default metadata
    │   └── page.jsx                   # Phase 1 foundation verification shell
    ├── components/
    │   ├── insights/                  # Planned Phase 7
    │   ├── layout/                    # Planned Phase 3 & 5
    │   ├── programs/                  # Planned Phase 6
    │   ├── sections/                  # Planned Phase 4 & 5
    │   └── ui/                        # Planned Phase 2
    ├── config/
    │   ├── forms.js                   # Approved inquiry & newsletter form schemas
    │   ├── media.js                   # Centralized media asset registry
    │   └── site.js                    # Coach identity, Coach Rise attribution, nav, contact, booking
    ├── data/
    │   ├── faqs.js                    # FAQ items
    │   ├── process.js                 # 4-step coaching process items
    │   ├── programs.js                # 6 program definitions
    │   └── testimonials.js            # Rating, featured testimonial, transformation comparisons
    └── lib/
        └── mdx.js                     # Local MDX reader (fs + gray-matter)
```

## Route Map (From Reference Site Audit)

| Route | Purpose | Implementation Status |
| :--- | :--- | :--- |
| `/` | Homepage (Phase 1 verification shell only; sections start Phase 4–5) | Phase 1 Shell |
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
