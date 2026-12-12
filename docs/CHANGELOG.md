# Changelog

All notable changes to this project will be documented here. Entries reflect only what has actually been created, implemented, or verified.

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
