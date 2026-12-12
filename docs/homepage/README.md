# Homepage Sections Documentation

Tracks section-by-section implementation and browser verification for `/` (`src/app/page.jsx`).

## Section Inventory (Top to Bottom)

| # | Section | Anchor ID | Key Elements (From Reference Audit) | Status | Verified |
| :-: | :--- | :--- | :--- | :--- | :---: |
| 1 | **Header Navigation** | — | Floating pill (`JOEL VASSOS` → `/`, `44×32px` morphing toggle) + accessible dark dropdown (`Home`, `Programs`, `Results`, `Process`, `About`, `FAQs`, `Insights`, `Contact`) (`src/components/layout/Header.jsx`) | **Complete** | **Yes** |
| 2 | **Hero / Banner** | — | Credentials eyebrow, headline, subtitle, value prop, primary CTA (`Start Your Training` → `#contact`) | Not Started | No |
| 3 | **Stats Ticker** | — | Scrolling strip of 7 proof metrics (clients coached, rating, results timeframe, retention, online & in-person, sessions, certified) | Not Started | No |
| 4 | **Rating & Featured Testimonial** | — | `4.9 / 5` rating summary + featured client quote with measurable outcome | Not Started | No |
| 5 | **Your Coach** | `#author` | Coach portrait, credentials, philosophy headline, bio copy | Not Started | No |
| 6 | **Programs Slideshow** | `#programs` | `"Programs built around your goal"` + `Previous`/`Next` carousel linking to the 6 `/programs/[slug]` pages | Not Started | No |
| 7 | **Coaching Differentiators** | — | 4 value cards (`Programs built for you`, `Support that sticks`, `Coaching that adjusts`, `No fluff. Just results`) | Not Started | No |
| 8 | **Results & Transformations** | `#results` | Client quotes + interactive `Before`/`After` image comparison sliders | Not Started | No |
| 9 | **Process** | `#process` | Present in nav/DOM on reference site (rendered empty during audit — see `DECISIONS_LOG.md` Q-04) | Pending Decision | No |
| 10 | **FAQs** | `#faq` | 5 accordion items (first expanded by default) + `"Still have questions?"` secondary contact CTA | Not Started | No |
| 11 | **Contact / Strategy Call** | `#contact` | Direct Coach Rise contact details + Inquiry Form (+ optional booking CTA only if approved in Q-01) | Not Started | No |
| 12 | **Footer** | — | Brand tagline, copyright, `SITEMAP`, `LEGAL`, `FOLLOW` links, brand logo | Not Started | No |

## Updating This Folder
As each section is implemented in Phase 3, add detailed component notes here (or in dedicated `docs/homepage/<section>.md` files when a section has complex interactive state like the comparison slider or contact form) and update the status table above only after browser verification.
