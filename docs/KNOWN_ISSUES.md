# Known Issues & Reference Audit Gaps

Tracks active limitations/notes in the codebase and known quirks/gaps observed on the reference site so they are not accidentally copied.

## Current Codebase Notes & Phase Limitations
1. **Text-based Coach Wordmark (Pending Final Logo)**: No custom logo asset or separate business name has been supplied for Joel Vassos yet. `Header.jsx` renders a clean uppercase `JOEL VASSOS` text wordmark using our Phase 2 `Oswald 700` display token (`font-display`) instead of adding the reference site's separate `Clash Display` font. Can be swapped via `siteConfig.coach.brandName` or an optional logo asset once provided.
2. **Pending Single-Page Navigation Reconciliation & Unbuilt Targets**:
   - The website follows a **single-page architecture** (`D-14`). The Phase 3 Header currently still contains an `/insights` link from the initial reference audit; it is intentionally left unchanged for now (with `prefetch={false}` preventing premature `404` requests) until final homepage sections are locked and the Header links are reconciled to in-page anchors.
   - Homepage anchor targets `#about`, `#testimonials`, `#programs`, and `#benefits` are live and verified; remaining anchor targets (`#results`, `#process`, `#faq`, `#contact`) will resolve as each standalone section is implemented (and Header's `Process` link can be reconciled with `#benefits` or a dedicated `#process` section during single-page nav reconciliation).
3. **Application Form Destination Undecided (`Q-05`)**: The Hero CTA (`Apply for 1:1 Coaching`) remains pointed to `/#contact`, and `#programs` package selection persists its chosen payload via `src/lib/selectedPackage.js` (`sessionStorage` + custom event) ready to auto-prefill the future application form once `#contact` is built. No fake form submission, booking, or payment exists.
4. **Provisional Portfolio-Demo Content & Pricing (`D-16`, `D-18`, `D-19`, `Q-07`)**:
   - `siteConfig.about` contains proposed portfolio-demo coaching philosophy copy awaiting Joel Vassos's review (zero fabricated personal history or credentials).
   - `siteConfig.testimonials` displays four real, strictly anonymous client messages from Joel's Instagram Testimonials highlight; final publication and reproduction permission still require Joel's confirmation before public launch.
   - `src/data/programs.js` uses proposed demo AUD (`A$`) rates for all four packages: `1:1 Online Coaching` (verified core service) plus three proposed demo offerings (`1:1 Personal Training`, `Custom Training Programme`, `Hybrid Coaching`) awaiting Joel's confirmation of availability, location, session duration, inclusions, and final pricing. An understated disclosure note is displayed in `#programs`.
   - `siteConfig.benefits` (`#benefits`) contains provisional portfolio-demo Coaching Benefits copy (4 benefit cards + headline) focused on practical 1:1 coaching value without fabricating unverified deliverables or guarantees; awaits Joel Vassos's final review.
5. **Webview Browser Emulation & Open Mobile View Note**:
   - `page.emulateMedia()` and `page.evaluate` are unsupported in the sandboxed `webview_browser`, so `prefers-reduced-motion: reduce` fallbacks for `#social-proof`, `#about` (`CoachSignature`), `#programs` (`.programs-carousel-track`), and `#benefits` (`BenefitsCoachVideo` `matchMedia` skip) were verified via source/compiled bundle inspection rather than runtime media-feature emulation.
   - Phase 4.1 fixed the `#programs` mobile carousel synchronization/slide-skipping causes (mid-flight `handleScroll` overwrites, `offsetLeft` vs. clamped `getBoundingClientRect()` target calculation, and missing `snap-always`) and verified full 4-slide navigation at `375×812`, `390×844`, `768×900`, `1024×768`, and `1440×900`. The separate external **Open Mobile View** preview tool was not accessible from this environment and should be spot-checked by the user.
6. **Slow Windows Filesystem Warning on `next build`**: Next builds succeed cleanly with exit code `0`, though Windows filesystem latency can make full builds take ~15s–2.5min.

## Reference Site Quirks to Avoid Copying
1. **Stray leading whitespace in `<select>` option values**: Reference form had `" Body Recomp"` and `" Improve Performance"` with leading spaces. Use clean strings in our data layer.
2. **Copy mismatch on call duration**: Reference `#contact` heading said *"20-minute strategy call"* while the Cal.com link said *"Schedule a 30-min call"*. Keep copy consistent once duration is chosen.
3. **Fake disabled button state**: Reference form dimmed `"Book My Free Call"` (`opacity: 0.5`) without setting HTML `disabled`, while relying on native HTML5 validation. Implement clear, accessible validation and button states.
4. **Template-developer placeholder links**: Reference mixed `hello@trainer.com` → `mailto:load.collab@gmail.com`, `+61 2 8000 0000` → `tel:+212604323983`, Sydney address → LA Google Maps URL, social icons → `framer.link/samgosah`, and `cal.com/samuelgsumo`. Replace all with centralized `src/config/site.js` values.
5. **Inconsistent program pages**: `body-recomposition-program` and `athletic-conditioning` omitted the `"What's included"` section and mid-page CTA present on the other 4 program pages. Standardize all 6 via one shared template.
6. **Uninspected reference pages (browser disconnect during Phase 0 audit)**:
   - Homepage `#programs` individual slideshow cards and `#process` anchor visual content (inspect right before Phase 3B/3C if needed).
   - `/legal/privacy-policy`, `/legal/terms-of-service`, `/404`, and the remaining 6 `/insights/*` article bodies (standard templates will be authored for Coach Rise in Phases 5–6).
