# Implementation Plan

A phased, section-by-section roadmap to faithfully recreate `https://trainer-sgs.framer.website/` for a real fitness coach under **Coach Rise**, architected as a reusable fitness-coach website template.

## Phase 0 — Reference Audits (Completed)
- Audited customer journey, routes, CTAs, contact/newsletter forms, and reference template boundaries.

## Phase 0.5 — Project Foundation & Living Documentation System (Completed)
- Established `AGENTS.md` and `docs/` living documentation system.

## Phase 1 — Technical Foundation (Current)
- Next.js App Router (JavaScript/JSX only, no TypeScript) + Tailwind CSS.
- Organized folder structure (`src/`, `content/insights/`, `public/images/`, `public/videos/`, `assets/source/`).
- Reusable configuration (`src/config/site.js`, `src/config/media.js`, `src/config/forms.js`) and data modules (`src/data/programs.js`, `src/data/testimonials.js`, `src/data/faqs.js`, `src/data/process.js`).
- Local MDX foundation (`src/lib/mdx.js` + starter `.mdx` verification file).
- Root layout, global styles, media asset inventory, and base application verification (build + live browser check).

## Phase 2 — Design System & Shared Components
- Inspect reference typography, colors, spacing, radii, container system, and responsive conventions.
- Finalize semantic Tailwind tokens in `src/app/globals.css` and document in `docs/DESIGN_SYSTEM.md`.
- Build reusable UI primitives (buttons, containers, section headers, animation utilities).

## Phase 3 — Header & Navigation
- Inspect reference header on desktop, tablet, and mobile.
- Implement desktop navigation, mobile/compact menu interactions, and verified anchor/route destinations.

## Phase 4 — Homepage Hero
- Inspect reference Hero across viewports.
- Evaluate supplied coach video (`720×1280`) vs. portrait/reference imagery for best fit.
- Implement faithful Hero layout, coach branding, responsive media, and CTA functionality.

## Phase 5 — Remaining Homepage Sections (One Section at a Time)
Inspect, implement, browser-verify, and report each section independently in reference order:
1. Programs (`#programs` + supporting intro/stats/differentiators per reference order)
2. Results (`#results` — including supplied before/after comparison images)
3. Process (`#process` — coherent 4-step coaching process matching reference visual language)
4. About (`#author`)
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
