# Homepage Sections Documentation

Tracks section-by-section implementation and browser verification for `/` (`src/app/page.jsx`).

## Section Inventory (Top to Bottom)

| # | Section | Anchor ID | Key Elements (From Reference Audit) | Status | Verified |
| :-: | :--- | :--- | :--- | :--- | :---: |
| 1 | **Header Navigation** | — | Floating pill (`JOEL VASSOS` → `/`, `44×32px` morphing toggle) + accessible dark dropdown (`Home`, `Programs`, `Results`, `Process`, `About`, `FAQs`, `Insights`, `Contact`) (`src/components/layout/Header.jsx`) | **Complete** | **Yes** |
| 2 | **Hero / Banner** | — | Full-viewport dark editorial Hero (`min-h-dvh`), responsive coach video + SSR `<picture>` poster + reduced-motion fallback, indented positioning eyebrow, `Build Muscle. Lose Fat. Get Stronger.` H1, `©20/26` stamp, value prop, primary CTA (`Apply for 1:1 Coaching` → `/#contact`), edge-to-edge `JOEL VASSOS` wordmark (`src/components/sections/Hero.jsx`, `HeroBackgroundVideo.jsx`) | **Complete** | **Yes** |
| 3 | **Stats Ticker** | — | Scrolling strip of 7 proof metrics (clients coached, rating, results timeframe, retention, online & in-person, sessions, certified) | Not Started | No |
| 4 | **Rating & Featured Testimonial** | — | `4.9 / 5` rating summary + featured client quote with measurable outcome | Not Started | No |
| 5 | **Your Coach** | `#author` | Coach portrait, credentials, philosophy headline, bio copy | Not Started | No |
| 6 | **Programs Slideshow** | `#programs` | `"Programs built around your goal"` + `Previous`/`Next` carousel linking to the 6 `/programs/[slug]` pages | Not Started | No |
| 7 | **Coaching Differentiators** | — | 4 value cards (`Programs built for you`, `Support that sticks`, `Coaching that adjusts`, `No fluff. Just results`) | Not Started | No |
| 8 | **Results & Transformations** | `#results` | Client quotes + interactive `Before`/`After` image comparison sliders | Not Started | No |
| 9 | **Process** | `#process` | Present in nav/DOM on reference site (rendered empty during audit — see `DECISIONS_LOG.md` Q-04) | Pending Decision | No |
| 10 | **FAQs** | `#faq` | 5 accordion items (first expanded by default) + `"Still have questions?"` secondary contact CTA | Not Started | No |
| 11 | **Contact / Strategy Call** | `#contact` | Direct Coach Rise contact details + Inquiry Form (+ optional booking CTA only if approved in Q-01) | Not Started | No |
| 12 | **Footer** | — | Brand tagline, copyright, `SITEMAP`, `LEGAL`, `FOLLOW` links, brand logo | Not Started | No |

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

## Updating This Folder
As each section is implemented in Phases 4–5, add detailed component notes here (or in dedicated `docs/homepage/<section>.md` files when a section has complex interactive state like the comparison slider or contact form) and update the status table above only after browser verification.
