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
| D-14 | 2026-12-13 | **Single-Page Website Architecture (Mandatory)** | The final website for Joel Vassos must be a single-page website where all primary content lives on `/` as vertically stacked sections navigated via anchor links. Do not create separate routes for homepage sections (no separate Insights/blog or program routes simply because the reference has them). The reference site is flexible inspiration; sections may be adapted, reordered, added, or omitted based on verified facts and conversion goals. |
| D-15 | 2026-12-13 | **Truthful Post-Hero Ticker (`#social-proof`)** | Because Joel Vassos has no verified client counts, ratings, retention percentages, or certifications yet, `#social-proof` displays 6 verified 1:1 online coaching highlights from `siteConfig.highlightsTicker` rather than copying fabricated reference statistics. |
| D-16 | 2026-12-13 | **Provisional Portfolio-Demo About Copy (`#about`)** | `siteConfig.about` uses proposed coaching philosophy and brand positioning tailored to Joel Vassos (Direction C — Balanced Coaching Philosophy) without fabricating personal history, age, hometown, years of experience, credentials, or client counts. Marked as provisional pending Joel's review and approval. |
| D-17 | 2026-12-13 | **Decorative Animated `Joel Vassos` Signature-Style Brand Treatment** | `CoachSignature.jsx` renders a custom monoline SVG draw animation spelling `Joel Vassos` as a distinctive brand lettering element inspired by the reference site — explicitly documented as a decorative brand treatment, not a verified handwritten signature. |
| D-18 | 2026-12-13 | **Anonymous Real-Message Testimonials (`#testimonials`) Placed After `#about` on `#364e4f`** | Instead of copying the reference `#stats` `4.9/5` aggregate rating, `#testimonials` sits immediately below `#about` on the deep slate-teal (`#364e4f`) surface, featuring four real anonymous client messages from Joel's Instagram Testimonials highlight (zero invented names/ratings/results; publication permission provisional pending Joel's confirmation). |

## Open Questions (Awaiting Verified Coach Input)

| ID | Topic | Notes | Needed By |
| :--- | :--- | :--- | :--- |
| Q-01 | **Coach Identity & Copy** | Verified credentials (if any), coach bio, direct contact email/phone, and optional custom logo mark (name, handle, title, and core goals are verified in `src/config/site.js`). | Upcoming Homepage Sections |
| Q-02 | **Additional Coach Photography** | Supporting imagery for upcoming sections (or confirmation to continue using supplied coach videos/posters; About portrait resolved in Phase 6). | Upcoming Sections |
| Q-03 | **Transformation Captions** | Confirm whether the two supplied before/after images (`transformation-comparison-01.jpg`, `transformation-comparison-02.jpg`) should carry specific verified captions/timeframes or remain unlabeled visual comparisons. | Results Section |
| Q-04 | **Cal.com & Lead Delivery Credentials** | Actual coach Cal.com URL, notification email, and form storage destination. | Lead Gen / Contact Phase |
| Q-05 | **Application Form Architecture & Navigation Reconciliation** | Decide whether the application form will be (1) embedded at the bottom of the homepage (`/#contact`) or (2) a dedicated application page opened from the primary CTA; also reconcile the Phase 3 Header navigation links (including `/insights`) with the final single-page section anchors. | Before Finalizing Header & Contact |
| Q-06 | **Testimonials Publication Permission (`D-18`)** | Four anonymous client messages from Joel's Instagram Testimonials highlight are live in the portfolio demo (`#testimonials`). Confirm final publication and reproduction permission with Joel Vassos before live launch. | Pre-Launch |
