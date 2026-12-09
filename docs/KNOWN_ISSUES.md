# Known Issues & Reference Audit Gaps

Tracks active bugs in the codebase (none yet, as no app code exists) and known quirks/gaps observed on the reference site so they are not accidentally copied.

## Codebase Issues
- *(None — application code has not been scaffolded yet.)*

## Reference Site Quirks to Avoid Copying
1. **Stray leading whitespace in `<select>` option values**: Reference form had `" Body Recomp"` and `" Improve Performance"` with leading spaces. Use clean strings in our data layer.
2. **Copy mismatch on call duration**: Reference `#contact` heading said *"20-minute strategy call"* while the Cal.com link said *"Schedule a 30-min call"*. Keep copy consistent once duration is chosen.
3. **Fake disabled button state**: Reference form dimmed `"Book My Free Call"` (`opacity: 0.5`) without setting HTML `disabled`, while relying on native HTML5 validation. Implement clear, accessible validation and button states.
4. **Template-developer placeholder links**: Reference mixed `hello@trainer.com` → `mailto:load.collab@gmail.com`, `+61 2 8000 0000` → `tel:+212604323983`, Sydney address → LA Google Maps URL, social icons → `framer.link/samgosah`, and `cal.com/samuelgsumo`. Replace all with centralized `src/config/site.js` values.
5. **Inconsistent program pages**: `body-recomposition-program` and `athletic-conditioning` omitted the `"What's included"` section and mid-page CTA present on the other 4 program pages. Standardize all 6 via one shared template.
6. **Uninspected reference pages (browser disconnect during Phase 0 audit)**:
   - Homepage `#programs` individual slideshow cards and `#process` anchor visual content (inspect right before Phase 3B/3C if needed).
   - `/legal/privacy-policy`, `/legal/terms-of-service`, `/404`, and the remaining 6 `/insights/*` article bodies (standard templates will be authored for Coach Rise in Phases 5–6).
