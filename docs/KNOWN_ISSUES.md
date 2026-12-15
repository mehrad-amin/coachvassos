# Known Issues & Reference Audit Gaps

Tracks active limitations/notes in the codebase and known quirks/gaps observed on the reference site so they are not accidentally copied.

## Current Codebase Notes & Phase Limitations
1. **Text-based Coach Wordmark (Pending Final Logo)**: No custom logo asset or separate business name has been supplied for Joel Vassos yet. `Header.jsx` renders a clean uppercase `JOEL VASSOS` text wordmark using our Phase 2 `Oswald 700` display token (`font-display`) instead of adding the reference site's separate `Clash Display` font. Can be swapped via `siteConfig.coach.brandName` or an optional logo asset once provided.
2. **Single-Page Navigation & Pending Future Anchors**:
   - Updated in Phase 10: Header navigation now displays live implemented sections plus the preserved Contact CTA (`Home`, `About`, `Testimonials`, `Programs`, `Benefits`, `How It Works`, `Results` → `/#results`, `Contact` → `/#contact`).
   - `Insights` remains removed from Header navigation while retaining its underlying MDX infrastructure (`content/insights/`, `src/lib/mdx.js`, `src/components/insights/`, `docs/insights/`).
   - `FAQs` (`/#faq`) is intentionally omitted from the Header until implemented in Phase 11. The preserved `Contact` CTA (`/#contact`) will become active in Phase 12.
3. **Application Form Destination & Future `#contact` Target (`Q-05`)**: The Hero CTA, `#process` CTA, and Header `Contact` link point to `/#contact` (which does not exist on the DOM until Phase 12), and `#programs` package selection persists its chosen payload via `src/lib/selectedPackage.js` (`sessionStorage` + custom event) ready to auto-prefill the future application form. No fake form submission, booking, or payment exists.
4. **Provisional Portfolio-Demo Content & Pricing (`D-16`, `D-18`, `D-19`, `D-20`, `D-21`, `Q-07`)**:
   - `siteConfig.about` contains proposed portfolio-demo coaching philosophy copy awaiting Joel Vassos's review (zero fabricated personal history or credentials).
   - `siteConfig.testimonials` displays four real, strictly anonymous client messages from Joel's Instagram Testimonials highlight; final publication and reproduction permission still require Joel's confirmation before public launch.
   - `src/data/programs.js` uses proposed demo AUD (`A$`) rates for all four packages: `1:1 Online Coaching` (verified core service) plus three proposed demo offerings (`1:1 Personal Training`, `Custom Training Programme`, `Hybrid Coaching`) awaiting Joel's confirmation of availability, location, session duration, inclusions, and final pricing. An understated disclosure note is displayed in `#programs`.
   - `siteConfig.benefits` (`#benefits`) contains provisional portfolio-demo Coaching Benefits copy (4 benefit cards + headline) focused on practical 1:1 coaching value without fabricating unverified deliverables or guarantees; awaits Joel Vassos's final review.
   - `src/data/process.js` (`#process`) contains provisional portfolio-demo four-step coaching journey copy (headline, supporting copy, and Steps 1–4) describing the intended experience without promising unverified deliverables (no free strategy call, response-time SLA, check-in cadence, specific app, or guaranteed outcomes); awaits Joel Vassos's confirmation.
   - `src/data/results.js` (`#results`) uses factual details and verbatim quotation derived directly from Joel Vassos's supplied Instagram transformation captions (Anonymous Client: 3 months, identity withheld; Joel Vassos: personal controlled growth phase; Brad: age 55, 119.7 kg → 99.9 kg / 19.8 kg lost over 8 months). Section editorial copy and final website publication permission for client imagery/captions await Joel Vassos's confirmation prior to public launch.
5. **Browser Verification Tooling Note**:
   - During Phase 10, the built-in `webview_browser` subagent could not attach to a Hub window after a server restart; all 5 target viewports (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`) were instead verified directly in live headless Google Chrome via CDP against the Next.js 15 production server (including DOM geometry, image natural/rendered ratio checks, Header anchor navigation, console/network monitoring, and visual screenshot inspection).
   - ESLint is not installed in `package.json` (no `.eslintrc*` / `eslint.config.*` configured), so `npm run build` type/build validation served as the static build check.
   - Phase 4.1 fixed the `#programs` mobile carousel synchronization/slide-skipping causes and verified full 4-slide navigation at all 5 viewports. The separate external **Open Mobile View** preview tool was not accessible from this environment and should be spot-checked by the user.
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
