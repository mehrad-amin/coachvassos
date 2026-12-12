# Known Issues & Reference Audit Gaps

Tracks active limitations/notes in the codebase and known quirks/gaps observed on the reference site so they are not accidentally copied.

## Current Codebase Notes & Phase Limitations
1. **Text-based Coach Wordmark (Pending Final Logo)**: No custom logo asset or separate business name has been supplied for Joel Vassos yet. `Header.jsx` renders a clean uppercase `JOEL VASSOS` text wordmark using our Phase 2 `Oswald 700` display token (`font-display`) instead of adding the reference site's separate `Clash Display` font. Can be swapped via `siteConfig.coach.brandName` or an optional logo asset once provided.
2. **Unbuilt Target Routes & Anchor Sections**:
   - `/insights` is scheduled for Phase 7. Dropdown `<Link>` items set `prefetch={false}` so opening the navigation menu does not trigger a premature `404` RSC prefetch request.
   - Homepage anchor targets (`#programs`, `#results`, `#process`, `#author`, `#faq`, `#contact`) will resolve as sections are implemented in Phases 4–5.
3. **Hero Primary CTA Destination Pending Verified Application URL**: The Hero CTA (`Apply for 1:1 Coaching`) currently targets `/#contact` (matching the reference site's `./#contact` flow). No verified external coaching application or Cal.com URL has been supplied yet; `#contact` will be built in Phase 5 and connected to a live submission/booking flow in Phase 9.
4. **Slow Windows Filesystem Warning on `next build`**: Turbopack/Next builds succeed cleanly with exit code `0`, though Windows filesystem latency can make full builds take ~15s–2.5min.

## Reference Site Quirks to Avoid Copying
1. **Stray leading whitespace in `<select>` option values**: Reference form had `" Body Recomp"` and `" Improve Performance"` with leading spaces. Use clean strings in our data layer.
2. **Copy mismatch on call duration**: Reference `#contact` heading said *"20-minute strategy call"* while the Cal.com link said *"Schedule a 30-min call"*. Keep copy consistent once duration is chosen.
3. **Fake disabled button state**: Reference form dimmed `"Book My Free Call"` (`opacity: 0.5`) without setting HTML `disabled`, while relying on native HTML5 validation. Implement clear, accessible validation and button states.
4. **Template-developer placeholder links**: Reference mixed `hello@trainer.com` → `mailto:load.collab@gmail.com`, `+61 2 8000 0000` → `tel:+212604323983`, Sydney address → LA Google Maps URL, social icons → `framer.link/samgosah`, and `cal.com/samuelgsumo`. Replace all with centralized `src/config/site.js` values.
5. **Inconsistent program pages**: `body-recomposition-program` and `athletic-conditioning` omitted the `"What's included"` section and mid-page CTA present on the other 4 program pages. Standardize all 6 via one shared template.
6. **Uninspected reference pages (browser disconnect during Phase 0 audit)**:
   - Homepage `#programs` individual slideshow cards and `#process` anchor visual content (inspect right before Phase 3B/3C if needed).
   - `/legal/privacy-policy`, `/legal/terms-of-service`, `/404`, and the remaining 6 `/insights/*` article bodies (standard templates will be authored for Coach Rise in Phases 5–6).
