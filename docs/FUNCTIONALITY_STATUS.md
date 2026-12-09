# Functionality Status

Tracks what interactive features and integrations are **actually implemented and browser-verified**.

> **Rule**: Never mark a feature as `Verified` until tested directly in a live browser.

| Feature | Scope | Status | Browser Verified | Notes |
| :--- | :--- | :--- | :---: | :--- |
| Base Next.js App Router + Tailwind CSS v4 Shell | Global | **Implemented & Verified** | **Yes** | Verified on `1440×900` & `390×844` with 0 console/network errors (Phase 1) |
| Local MDX Loader (`src/lib/mdx.js`) | `/insights` foundation | **Implemented** | N/A (Node/SSR verified) | Parses `content/insights/*.mdx` frontmatter & content cleanly; UI routes in Phase 7 |
| Responsive Header & Menu Drawer | Global | Not Implemented | No | Planned for Phase 3 |
| Smooth Anchor Navigation (`#programs`, `#results`, `#process`, `#author`, `#faq`, `#contact`) | Homepage | Not Implemented | No | Planned for Phase 3–5 |
| Programs Slideshow (`Previous` / `Next`) | Homepage `#programs` | Not Implemented | No | Planned for Phase 5 |
| Before/After Transformation Display | Homepage `#results` | Not Implemented | No | Planned for Phase 5 |
| FAQ Accordion | Homepage `#faq` | Not Implemented | No | Planned for Phase 5 |
| Inquiry Form UI & Client Validation | Homepage & 6 Program Pages | Not Implemented | No | Planned for Phase 5 / Phase 6 |
| Program Auto-Preselection on Program Pages | `/programs/[slug]` | Not Implemented | No | Planned for Phase 6 |
| Local MDX Blog Pages (`/insights` & `/insights/[slug]`) | Insights | Not Implemented | No | Planned for Phase 7 |
| Newsletter Signup Form UI | `/insights/[slug]` | Not Implemented | No | Planned for Phase 7 |
| Form Submission Backend (Storage / Email) | Forms | Not Implemented | No | Deferred until Phase 9 |
| Optional Cal.com Booking Integration | `#contact` / Post-submit | Not Implemented | No | Deferred until Phase 9 |
