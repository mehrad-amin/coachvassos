# Project Overview

## Dual Objective
1. **Fitness Coach Website — Joel Vassos (Built by Coach Rise)**: A faithful recreation of `https://trainer-sgs.framer.website/` tailored to real online fitness coach **Joel Vassos** (`@coachvasso`), his videos/media, coaching services, and contact details. Coach Rise is the web design studio (agency attribution only — never replaces the coach's identity).
2. **Reusable Fitness-Coach Template**: A clean, modular codebase structured so future Coach Rise clients can be launched by swapping centralized configuration (`src/config/`), branding tokens (`src/app/globals.css`), copy/data (`src/data/`), media (`public/`), and MDX blog articles (`content/insights/`) without rewriting layout components.

## Verified Coach Identity (Source of Truth for All Phases)
- **Coach Name**: Joel Vassos
- **Instagram Handle**: `@coachvasso` (`https://www.instagram.com/coachvasso/`)
- **Professional Identity**: Online Fitness Coach
- **Core Coaching Goals & Services**:
  - Build muscle
  - Lose fat
  - Get stronger
  - 1:1 online coaching
- **Verified Instagram Bio Wording** *(positioning foundation — do not copy verbatim into every section)*:
  - *"Online Fitness Coach"*
  - *"Build muscle • Lose fat • Get stronger"*
  - *"Apply for 1:1 coaching with the link below"*
- **Instagram Highlights Context**: `26 training`, `Testimonials`, `My Training`
- **Brand / Logo Note**: No final custom logo or separate business name has been supplied yet. The header uses a clean uppercase text wordmark (`JOEL VASSOS`) consistent with the reference site. Do not invent a business name, logo mark, credentials, years of experience, client counts, or biographical facts.

## Content & Copywriting Direction (Mandatory for All Future Phases)
All website copy across Hero, About, Programs, Results, Testimonials, Process, FAQs, and Contact must:
- Be written in natural, fluent, internationally understandable English.
- Communicate Joel Vassos's identity as a professional online fitness coach clearly and consistently.
- Be persuasive without sounding exaggerated — professional, confident, motivating, clear, and focused on prospective clients' goals and needs.
- Clearly explain the value of working with Joel, describe the 1:1 online coaching experience, address prospective client concerns, and encourage qualified visitors to apply for 1:1 coaching.
- **Strictly avoid**: generic fitness filler text, repetitive AI-sounding phrases, overly aggressive sales language, empty motivational slogans, unsupported claims, or fabricated certifications, qualifications, years of experience, client counts, transformations, or guaranteed results.

## Target Audience & Business Model
- **Audience**: Prospective 1-on-1 personal training and online coaching clients looking for structured strength, body recomposition, athletic conditioning, or transformation coaching.
- **Conversion Model**: Consultative lead generation via an inquiry form (with optional Cal.com booking to be connected in Phase 9).

## Website Architecture Direction — Single-Page Website (Mandatory)
- **Single-Page Architecture**: The final website for **Joel Vassos** must be a **single-page website**, not a conventional multi-page marketing site. All primary website content lives on the homepage (`/`) as vertically stacked sections.
- **Navigation**: Primary navigation should ultimately link to homepage sections via in-page anchors (e.g., `/#programs`, `/#results`, `/#about`, `/#faq`, `/#contact`) rather than creating separate routes for sections. Existing Phase 3 Header links (including `/insights`) are preserved unchanged for now and recorded as a pending navigation reconciliation item.
- **Flexible Reference Usage**: `https://trainer-sgs.framer.website/` is a visual and structural design reference, not a fixed specification. Sections may be added, removed, reordered, adapted, or rewritten to serve Joel Vassos's real coaching offer, verified facts, and conversion goals.
- **Application Form Destination (Undecided)**: The final application flow has not yet been decided — it may be either (1) an embedded application form at the bottom of the homepage or (2) a dedicated application page opened from the primary CTA. Until decided, the Hero CTA remains pointed to `/#contact` with no external service connected.

## Technical Architecture (Implemented in Phase 1, Deployment Configured in Phase 13)
- **Framework**: Next.js 15 (`15.5.29`, App Router)
- **Language**: JavaScript & JSX only for all application code (infrastructure-only `open-next.config.ts` required by `@opennextjs/cloudflare`)
- **Styling**: Tailwind CSS v4 exclusively (`@tailwindcss/postcss`, minimal global CSS for `@theme` tokens & base rules)
- **Deployment Target**: Cloudflare Workers via `@opennextjs/cloudflare` (`1.21.0`) + Wrangler (`4.173.1`) with `nodejs_compat` — preserves statically prerendered pages (`○ Static`) while keeping the runtime ready for future server-side Route Handlers (`docs/CLOUDFLARE_DEPLOYMENT.md`)
- **Content & Data**: Modular client-swappable files in `src/config/` (`site.js`, `media.js`, `forms.js`) and `src/data/` (`programs.js`, `testimonials.js`, `faqs.js`, `process.js`, `results.js`); local MDX loader (`src/lib/mdx.js`) remains available as an unused template capability (no separate Insights/blog route is planned for Joel's single-page site)
- **Backend / Integrations**: Deferred (no database, no custom admin panel, no paid CMS, no live external form/booking integrations yet)

## Current Codebase State
- Active workspace: `C:\Users\R.F\.gemini\antigravity\scratch\coach-rise-trainer`
- **Completed & Verified**: Phases 1–12, Final Phase (Footer), Pre-Launch QA Audit (`docs/FINAL_QA_REPORT.md`), and **Phase 13 — Cloudflare OpenNext & Wrangler Setup** (`docs/CLOUDFLARE_DEPLOYMENT.md`).
- **Next Up**: User GitHub push and Cloudflare Workers deployment (account-level handoff), followed by optional pre-launch visual/SEO polish and future server-side form integration once Joel Vassos confirms content.

## Reference Site Attribution & Boundaries
- Reference layout & UX source: `https://trainer-sgs.framer.website/`
- All template-developer personal details (`Julian Vance`, `hello@trainer.com`, `load.collab@gmail.com`, `+212604323983`, LA Maps URL, `framer.link/samgosah`, `cal.com/samuelgsumo`) are strictly excluded and never reused.
