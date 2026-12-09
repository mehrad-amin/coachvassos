# Project Overview

## Dual Objective
1. **Fitness Coach Website (Built by Coach Rise)**: A faithful recreation of `https://trainer-sgs.framer.website/` tailored to the real fitness coach's identity, photography, videos, programs, and contact details. Coach Rise is the web design studio (agency attribution only — never replaces the coach's identity).
2. **Reusable Fitness-Coach Template**: A clean, modular codebase structured so future Coach Rise clients can be launched by swapping centralized configuration (`src/config/`), branding tokens (`src/app/globals.css`), copy/data (`src/data/`), media (`public/`), and MDX blog articles (`content/insights/`) without rewriting layout components.

## Target Audience & Business Model
- **Audience**: Prospective 1-on-1 personal training and online coaching clients looking for structured strength, body recomposition, athletic conditioning, or transformation coaching.
- **Conversion Model**: Consultative lead generation via an inquiry form (with optional Cal.com booking to be connected in Phase 9).

## Technical Architecture (Implemented in Phase 1)
- **Framework**: Next.js 15 (App Router)
- **Language**: JavaScript & JSX only (zero TypeScript)
- **Styling**: Tailwind CSS v4 exclusively (`@tailwindcss/postcss`, minimal global CSS for `@theme` tokens & base rules)
- **Blog / Insights**: Local MDX files (`content/insights/*.mdx`) parsed via `src/lib/mdx.js` (`gray-matter` + `next-mdx-remote`)
- **Configuration & Data**: Modular client-swappable files in `src/config/` (`site.js`, `media.js`, `forms.js`) and `src/data/` (`programs.js`, `testimonials.js`, `faqs.js`, `process.js`)
- **Backend / Integrations**: Deferred until Phase 9 (no database, no custom admin panel, no paid CMS, no live external form/booking integrations yet)

## Current Codebase State
- Active workspace: `C:\Users\R.F\.gemini\antigravity\scratch\coach-rise-trainer`
- **Phase 1 — Technical Foundation** is implemented: Next.js App Router, Tailwind CSS, reusable config/data modules, local MDX pipeline, organized media structure (`assets/source/` for untouched originals, `public/` for web-optimized production assets), and base verification shell.
- Visual design system tokens (Phase 2), Header/Navigation (Phase 3), and Homepage/Program/Insights/Legal pages (Phases 4–8) are next in sequence.

## Reference Site Attribution & Boundaries
- Reference layout & UX source: `https://trainer-sgs.framer.website/`
- All template-developer personal details (`Julian Vance`, `hello@trainer.com`, `load.collab@gmail.com`, `+212604323983`, LA Maps URL, `framer.link/samgosah`, `cal.com/samuelgsumo`) are strictly excluded and never reused.
