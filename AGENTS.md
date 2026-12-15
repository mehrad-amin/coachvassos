# AGENTS.md — Coach Rise & Reusable Fitness-Coach Template

Permanent rules for AI agents working in this repository. Keep this file concise; store detailed specs inside `docs/`.

## 1. Project Goals
1. Build a portfolio website for **Coach Rise**, recreated section-by-section from `https://trainer-sgs.framer.website/`.
2. Architect the codebase as a **reusable fitness-coach template** where branding, colors, copy, images, programs, and features are cleanly separated from layout components.

## 2. Technical Constraints (Mandatory)
- **Language**: JavaScript (`.js`) and JSX (`.jsx`) only for all application code. **Never introduce TypeScript** (`.ts`, `.tsx`, `tsconfig.json`) into application code; the sole permitted exception is the adapter-required root `open-next.config.ts` infrastructure config.
- **Framework**: Next.js App Router (`src/app/`). Preserve existing working App Router conventions once scaffolded.
- **Deployment Target**: Cloudflare Workers via `@opennextjs/cloudflare` + Wrangler (`wrangler.jsonc`, `open-next.config.ts`, `public/_headers`). Do not switch to `output: 'export'` or `vinext` without explicit user approval (see `docs/CLOUDFLARE_DEPLOYMENT.md`).
- **Styling**: **Tailwind CSS exclusively**.
  - Do not add CSS frameworks or component styling libraries (Bootstrap, MUI, Chakra UI, styled-components, etc.).
  - Use plain CSS only when genuinely needed for global styles, `@theme`/tokens, custom animations, or behavior Tailwind utilities cannot cleanly express.
  - Before adding any styling dependency, verify whether existing Tailwind utilities suffice.
- **Content**: Local **MDX** files for `/insights` blog posts and local JS/JSON data modules for site config, programs, testimonials, and FAQs.
- **No Premature Backend**: Do not add a database, custom admin dashboard, paid CMS, or external integrations (Google Sheets, email APIs, Cal.com) without explicit user approval.
- **Dependencies**: Avoid unnecessary packages and paid services.

## 3. Working Efficiency
- Read `docs/PROJECT_STATUS.md` first to orient yourself.
- Inspect only the files and `docs/` pages relevant to your current phase. Do not run full-project audits when existing documentation already answers the question.
- Preserve existing working code; avoid unrelated edits.
- Never copy template-developer personal details, email addresses, phone numbers, map URLs, or `cal.com/samuelgsumo` from the reference site.

## 4. Living Documentation Workflow
After every completed implementation phase, update:
1. The relevant section doc (`docs/homepage/`, `docs/programs/`, `docs/insights/`, or `docs/legal/`).
2. `docs/DESIGN_SYSTEM.md` — only when a reusable design token or pattern changes.
3. `docs/FUNCTIONALITY_STATUS.md` — whenever interactive behavior or forms change.
4. `docs/PROJECT_STATUS.md` — keep short and current.
5. `docs/CHANGELOG.md` — log what was actually built and tested.
6. `docs/IMPLEMENTATION_PLAN.md` — only if the roadmap changes.

## 5. Verification Rule
- Document **only what is actually implemented and tested**, never what is merely planned.
- **Never mark a section or feature as verified without actual browser verification** (desktop + mobile responsiveness, interactive states, and console error check).
