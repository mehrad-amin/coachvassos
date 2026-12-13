# Functionality Status

Tracks what interactive features and integrations are **actually implemented and browser-verified**.

> **Rule**: Never mark a feature as `Verified` until tested directly in a live browser.

| Feature | Scope | Status | Browser Verified | Notes |
| :--- | :--- | :--- | :---: | :--- |
| Base Next.js App Router + Tailwind CSS v4 Shell | Global | **Implemented & Verified** | **Yes** | Verified on `1440×900` & `390×844` with 0 console/network errors (Phase 1) |
| Local MDX Loader (`src/lib/mdx.js`) | `/insights` foundation | **Implemented** | N/A (Node/SSR verified) | Parses `content/insights/*.mdx` frontmatter & content cleanly; UI routes in Phase 7 |
| Responsive Header & Menu Drawer | Global | **Implemented & Verified** | **Yes** | Floating pill header + expandable dark dropdown (`src/components/layout/Header.jsx`) verified on `1440×900`, `768×900`, `390×844`, `375×812` with keyboard/Escape focus restoration, backdrop dismissal, 0 console & 0 network errors (Phase 3) |
| Homepage Hero Responsive Video, Poster & Reduced-Motion Fallback | Homepage Hero | **Implemented & Verified** | **Yes** | Single-source responsive video (`coach-front-raises-hero.mp4` `>=810px` / `coach-triceps-pushdown.mp4` `<=809.98px`) over SSR `<picture>` poster (`fetchPriority="high"`); verified playback framing at start/mid/end, zero dual-video download, and `videoCount: 0` under `prefers-reduced-motion: reduce` (Phase 4) |
| Hero Primary CTA (`Apply for 1:1 Coaching`) | Homepage Hero | **Wired (Temporary Anchor)** | **Yes** | Links to `/#contact` (verified hash update on click); application form destination (embedded `#contact` vs. dedicated page) remains undecided (Q-05) |
| Coaching Highlights Ticker (`#social-proof`) & Pause/Play Control | Homepage `#social-proof` | **Implemented & Verified** | **Yes** | Full-bleed white (`84px`) scrolling strip (`src/components/sections/HighlightsTicker.jsx`) verified on `1440×900`, `768×900`, `390×844`, `375×812`: active CSS marquee motion, working Pause/Play toggle (`data-paused` + dynamic `aria-label`), `aria-hidden="true"` duplicate list, compiled CSS `prefers-reduced-motion: reduce` static fallback, `0` overflow, `0` console/network errors (Phase 5) |
| Personalized Coach Bio / About (`#about`) & Animated `Joel Vassos` Signature | Homepage `#about` | **Implemented & Verified** | **Yes** | Warm stone (`#eff0e9`) 2-column desktop / stacked mobile layout (`src/components/sections/About.jsx`, `CoachSignature.jsx`) verified on `1440×900`, `768×900`, `390×844`, `375×812`: `#about` anchor scroll from Header, crisp portrait (`joel-vassos-about.jpg`, HTTP 200), one-time viewport-triggered `Joel Vassos` SVG stroke draw (`data-state="idle"` → `"drawn"`), static `prefers-reduced-motion: reduce` fallback in compiled CSS, `0` overflow, `0` console/network errors (Phase 6) |
| Smooth Anchor Navigation (`#about` live; `#programs`, `#results`, `#process`, `#faq`, `#contact` pending) | Homepage | **Wired in Header (`#about` Live & Verified)** | Partial | Header `About` link scrolls smoothly to `#about` and closes menu; remaining target sections are added one at a time, and Header links (including `/insights`) will be reconciled with final single-page sections |
| Programs Slideshow (`Previous` / `Next`) | Homepage `#programs` | Not Implemented | No | Planned for Phase 5 |
| Before/After Transformation Display | Homepage `#results` | Not Implemented | No | Planned for Phase 5 |
| FAQ Accordion | Homepage `#faq` | Not Implemented | No | Planned for Phase 5 |
| Inquiry Form UI & Client Validation | Homepage & 6 Program Pages | Not Implemented | No | Planned for Phase 5 / Phase 6 |
| Program Auto-Preselection on Program Pages | `/programs/[slug]` | Not Implemented | No | Planned for Phase 6 |
| Local MDX Blog Pages (`/insights` & `/insights/[slug]`) | Insights | Not Implemented | No | Planned for Phase 7 |
| Newsletter Signup Form UI | `/insights/[slug]` | Not Implemented | No | Planned for Phase 7 |
| Form Submission Backend (Storage / Email) | Forms | Not Implemented | No | Deferred until Phase 9 |
| Optional Cal.com Booking Integration | `#contact` / Post-submit | Not Implemented | No | Deferred until Phase 9 |
