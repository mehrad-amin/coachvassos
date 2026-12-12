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

## Phase 5 — Remaining Homepage Sections (Next — Pending User Approval, One Section at a Time)
Inspect, implement, browser-verify, and report each section independently in reference order:
1. Stats Ticker, Rating & Coach Bio (`#social-proof`, `#stats`, `#author`)
2. Programs (`#programs`) & Coaching Differentiators (`#benefits`)
3. Process (`#process` — coherent 4-step coaching process matching reference visual language)
4. Results (`#results` — including supplied before/after comparison images)
5. FAQs (`#faq`)
6. Contact (`#contact` — UI + client validation, external backend deferred to Phase 9)
7. Footer

## Phase 6 — Six Program Pages
- Reusable dynamic template (`src/app/programs/[slug]/page.jsx`) covering all 6 routes:
  - `/programs/1-on-1-personal-training`
  - `/programs/online-coaching`
  - `/programs/12-week-strength-build`
  - `/programs/body-recomposition-program`
  - `/programs/athletic-conditioning`
  - `/programs/transformation-program`

## Phase 7 — Insights / Blog
- `/insights` listing page and `/insights/[slug]` MDX article renderer backed by `content/insights/*.mdx`.
- Article newsletter signup UI (`"Fitness notes, in your inbox"`).

## Phase 8 — Legal Pages and 404
- `/legal/privacy-policy`, `/legal/terms-of-service`, and `src/app/not-found.jsx`.

## Phase 9 — Lead Generation & Booking
- Connect approved inquiry form submission, lead storage, email notifications, and optional Cal.com booking (only after credentials and destinations are verified).

## Phase 10 — Full Website QA
- Full desktop (`1440×900`), tablet (`768×900`), and mobile (`390×844`, `375×812`) visual comparison against reference, routes, forms, media, accessibility, SEO, performance, console, and production build verification.
