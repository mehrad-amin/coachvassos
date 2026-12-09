# Decisions Log

Tracks architectural, design, and product decisions—plus open questions requiring user input.

## Locked Decisions

| ID | Date | Decision | Rationale |
| :--- | :--- | :--- | :--- |
| D-01 | 2026-12-07 | **JavaScript & JSX only (no TypeScript)** | Explicit project rule for simplicity and maintainability. |
| D-02 | 2026-12-07 | **Next.js App Router** | Modern file-based routing for homepage, dynamic `/programs/[slug]`, MDX `/insights/[slug]`, and `/legal/*`. |
| D-03 | 2026-12-07 | **Tailwind CSS exclusively** | Consistent, responsive utility styling without heavy UI frameworks (no Bootstrap, MUI, Chakra, styled-components). Plain CSS only when genuinely necessary (tokens, keyframes, slider controls). |
| D-04 | 2026-12-07 | **Local MDX for `/insights` blog** | Zero paid CMS or database overhead; easy to swap articles per fitness-coach client. |
| D-05 | 2026-12-07 | **No database, custom admin dashboard, or paid CMS** | Keeps template lightweight, static/edge-friendly, and free to host. |
| D-06 | 2026-12-07 | **Never reuse reference template's personal/booking data** | `cal.com/samuelgsumo`, `load.collab@gmail.com`, `+212604323983`, LA Maps link, and `samgosah` social URLs belong to the Framer template developer (`SAM™`). |
| D-07 | 2026-12-07 | **Project workspace at `C:\Users\R.F\.gemini\antigravity\scratch\coach-rise-trainer`** | Active repository root for development and living docs. |
| D-08 | 2026-12-09 | **Strict Identity Separation: Coach Rise (Agency) vs. Fitness Coach (Primary Subject)** | Coach Rise is the web design studio; the real fitness coach is the website's primary brand. Never replace the coach's identity with Coach Rise. |
| D-09 | 2026-12-09 | **Approved Inquiry Form Fields** | Full Name, Email, Program Interest (auto-preselected on program pages), Primary Goal, Training Experience (optional), Training Format (conditional on coach services), Message (optional). |
| D-10 | 2026-12-09 | **Lead-Gen & Booking Direction (Phase 9)** | Inquiry form followed by optional Cal.com booking. External integrations (Sheets/Email/Cal.com) are deferred until Phase 9. |
| D-11 | 2026-12-09 | **Four-Step Coaching Process Section (`#process`)** | Preserve `#process` position in homepage flow; if reference section is empty/incomplete, implement a coherent 4-step process matching the reference visual language. |
| D-12 | 2026-12-09 | **Standardize All 6 Program Pages** | Keep all 6 program routes using a consistent reusable template (intro, What's Included, details, supporting content, mid-page CTA, FAQ, final inquiry CTA) while preserving unique content. |
| D-13 | 2026-12-09 | **Media Preservation & Web Video Optimization** | Preserve original user-supplied assets untouched in `assets/source/`. Produce web-optimized muted H.264 MP4 (`faststart`, stripped audio) + poster frame in `public/videos/` and `public/images/coach/`. |

## Open Questions (Awaiting Verified Coach Input)

| ID | Topic | Notes | Needed By |
| :--- | :--- | :--- | :--- |
| Q-01 | **Coach Identity & Copy** | Real coach name, brand name, credentials, bio, contact details, and social handles (currently clearly marked placeholders in `src/config/site.js`). | Phases 3–5 |
| Q-02 | **Additional Coach Photography** | Coach portraits for Hero and About (`#author`) and program imagery (or confirmation to use permitted reference imagery where coach photos are not supplied). | Phases 4–6 |
| Q-03 | **Transformation Captions** | Confirm whether the two supplied before/after images (`transformation-comparison-01.jpg`, `transformation-comparison-02.jpg`) should carry specific verified captions/timeframes or remain unlabeled visual comparisons. | Phase 5 (Results) |
| Q-04 | **Cal.com & Lead Delivery Credentials** | Actual coach Cal.com URL, notification email, and form storage destination. | Phase 9 |
