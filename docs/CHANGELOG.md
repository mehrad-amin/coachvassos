# Changelog

All notable changes to this project will be documented here. Entries reflect only what has actually been created, implemented, or verified.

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
