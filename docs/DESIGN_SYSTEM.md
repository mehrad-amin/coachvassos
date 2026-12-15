# Design System

> **Status**: Verified and implemented in **Phase 2 — Design System & Shared Components** (`src/app/globals.css`, `src/app/layout.jsx`, `src/components/ui/*`).  
> **Visual Source of Truth**: Live DOM/CSS inspection of `https://trainer-sgs.framer.website/` across `1440×900`, `768×900`, `390×844`, and `375×812`.

---

## 1. Styling Policy (Mandatory)
- **Tailwind CSS v4 exclusively** (`@tailwindcss/postcss`, `@theme` tokens in `src/app/globals.css`).
- **No external CSS frameworks or UI libraries** (no Bootstrap, Material UI, Chakra UI, styled-components, etc.).
- **Plain CSS exception**: Permitted only in `src/app/globals.css` for `@theme` custom properties, base resets, `@keyframes marquee-scroll`, and signature button bar-swap transitions.

---

## 2. Typography & Font Configuration

### Verified Reference Fonts
Extracted from live `@font-face` declarations on `https://trainer-sgs.framer.website/`:
- **Oswald** (`600`, `700`) — Primary display / H1–H6 headings & large stats, always `uppercase`.
- **Geist** (`400`, `500`, `600`, `700`) — Primary UI, body copy, eyebrows, labels, buttons, form inputs.
- **Roboto Mono** (`400`) — Monospace utility/metadata.
- *(Reference also loads `Inter` and `Clash Display` in Framer's `@font-face` declarations; `Oswald`, `Geist`, and `Roboto Mono` handle all primary visible display, body, and utility typography.)*

### Loading Strategy (`src/app/layout.jsx`)
Self-hosted local SIL OFL font packages (`@fontsource/oswald`, `@fontsource/geist`, `@fontsource/roboto-mono`) imported directly in `src/app/layout.jsx` for zero external font-CDN dependency, reliable offline/proxy builds, and optimal loading:
- `Oswald` (`600`, `700`) → `--font-display`
- `Geist` (`400`, `500`, `600`, `700`) → `--font-sans`
- `Roboto Mono` (`400`) → `--font-mono`

### Verified Typography Scale (Across Framer Breakpoints)
*(Note: Framer defines Desktop `>=1440px`, Tablet `810–1439.98px`, Mobile `<=809.98px` — therefore `768px`, `390px`, and `375px` all render the Mobile scale.)*

| Role | Font / Weight | Line-Height / Tracking / Transform | Mobile (`<=809.98px`) | Tablet (`810–1439.98px`) | Desktop (`>=1440px`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | Oswald `700` | `1em` / `-0.04em` / `uppercase` | `52px` base (SVG-fit) | `84px` base (SVG-fit) | `140px` base (SVG-fit) |
| **Stats Display** | Oswald `700` | `1em` / `0em` / `none` | `84px` | `84px` | `84px` |
| **Section H2** | Oswald `700` | `1em` / `-0.04em` / `uppercase` | `36px` | `58px` | `64px` |
| **Subsection H3** | Oswald `700` | `1.1em` / `-0.04em` / `uppercase` | `30px` | `42px` | `48px` |
| **Sub-display H4** | Oswald `700` | `1.2em` / `-0.02em` / `uppercase` | `24px` | `33px` | `40px` |
| **Card H5** | Oswald `700` | `1.2em` / `-0.02em` / `uppercase` | `22px` | `25px` | `32px` |
| **Quote / Author H6** | Oswald `700` | `1.2em` / `-0.02em` / `uppercase` | `20px` | `21px` | `26px` |
| **Lead / Large Body** | Geist `400` / `600` | `1.4em` / `-0.02em` / `none` | `16px` | `16px` | `20px` |
| **Standard Body** | Geist `400` | `1.4em` / `-0.02em` / `none` | `14px` | `14px` | `16px` |
| **Small / Meta Body** | Geist `400` | `1.4em` / `-0.02em` / `none` | `12px` | `14px` | `14px` |
| **Button & Eyebrow** | Geist `500` | `1.6em` / `-0.02em` / `uppercase` | `14px` | `14px` | `14px` |

---

## 3. Verified Color Tokens (`src/app/globals.css`)

| Semantic Token | Value | Reference Role |
| :--- | :--- | :--- |
| `--color-background` | `#eff0e9` | Primary warm off-white/stone page & light section background; light ink on dark surfaces |
| `--color-surface` | `#ffffff` | Pure white — ticker strip, FAQ accordion cards, benefits wrapper, nav pill |
| `--color-surface-subtle` | `#fafafa` | Near-white subtle surface |
| `--color-surface-warm` | `#e8e2df` | Warm beige/taupe alternating benefit card |
| `--color-surface-cool` | `#e6eef3` | Cool light accent surface |
| `--color-surface-dark` | `#364e4f` | Dark slate-teal alternating sections (`#programs`, `#results`, dark benefit cards) |
| `--color-ink` | `#212727` | Primary dark charcoal headings, body text, controls |
| `--color-ink-deep` | `#0e0d0b` | Deep near-black ink |
| `--color-ink-secondary` | `#4d5051` | Secondary dark gray body copy |
| `--color-ink-on-dark` | `#eff0e9` | Primary light text on `#364e4f` / dark photography |
| `--color-muted` | `#888888` | Muted gray labels |
| `--color-placeholder` | `#999999` | Input placeholders & muted link hover |
| `--color-border` | `#d9d9d9` | Light neutral divider/border |
| `--color-border-subtle` | `rgba(6, 3, 12, 0.15)` | Subtle input/divider border |
| `--color-input-bg` | `rgba(255, 255, 255, 0.35)` | Frosted light form input fill |
| `--color-overlay-dark` | `rgba(8, 8, 8, 0.32)` | Dark photo/video overlay scrim |
| `--color-accent` | `#165ff8` | Electric Blue — primary CTA BG, secondary CTA text & indicator pill |
| `--color-accent-soft` | `#dae5f2` | Soft Ice Blue — primary CTA text & indicator pill, secondary CTA BG |
| `--color-accent-mid` | `#1f7ddb` | Mid blue accent |
| `--color-accent-deep` | `#04284e` | Deep navy accent |
| `--color-error` / `dark` / `soft` | `#ba1a1a` / `#93000a` / `#ffdad6` | Form validation & destructive feedback |

---

## 4. Layout, Radii, Shadows & Responsive Conventions

- **Breakpoints (`@theme`)**:
  - `tablet`: `50.625rem` (`810px`, exact Framer tablet threshold)
  - `desktop`: `90rem` (`1440px`, exact Framer desktop threshold)
- **Container Max-Widths**: `1440px` (`default`), `1280px` (`wide`), `1080px` (`medium`), `768px` (`narrow`), `600px` (`tight`).
- **Standard Section Padding**:
  - Mobile (`<=809.98px`): `64px 16px` (`py-16 px-4`)
  - Tablet (`810–1439.98px`): `80px 40px` (`tablet:py-20 tablet:px-10`)
  - Desktop (`>=1440px`): `112px 40px` (`desktop:py-28 desktop:px-10`)
- **Border Radii**: `--radius-pill-bar: 2px`, `--radius-input: 6px` (top corners only on underline inputs), `--radius-button: 8px`, `--radius-card: 16px`, `--radius-container: 24px`.
- **Shadow**: Flat surfaces by default; `--shadow-control` (`0 2px 4px rgba(0,0,0,0.1), 0 1px 0 rgba(0,0,0,0.05), 0 0 0 1px rgba(255,255,255,0.15)`) for floating interactive controls.
- **Dark-Surface Editorial Card Pattern (Phase 7)**: On `surface="dark"` (`#364e4f`) sections, pair a high-contrast warm-stone (`bg-background` `#eff0e9`) featured block with subtle charcoal-tinted supporting cards (`bg-ink/45 border border-ink-on-dark/12 rounded-[16px]`) and `4px` vertical accent pill bars (`bg-accent` on light / `bg-accent-soft` on dark, `--radius-pill-bar: 2px`) to echo the reference button indicator without heavy shadows or glassmorphism. Multi-message client threads use left-accented stacked blocks (`border-l-2 border-accent-soft/45 bg-ink-on-dark/[0.04]`).
- **Interactive Package Card & Carousel Controls Pattern (Phase 8 / 8.5)**:
  - Carousel Prev/Next controls match the reference geometry (`40×40px`, `rounded-[8px]`, `bg-ink` `#212727`, `gap-2` `8px`), paired with `Roboto Mono` range/position counter (`01–02 / 04` desktop, `01 / 04` tablet/mobile) and pill slide markers (`w-7 bg-background` primary active, `w-4 bg-ink-on-dark/65` visible in 2-card desktop window, `w-2.5 bg-ink-on-dark/30` inactive — non-color-only affordance).
  - Native horizontal scroll-snap track (`.programs-carousel-track`: `scroll-snap-type: x mandatory; overscroll-behavior-x: contain; touch-action: manipulation;`, with `scroll-behavior: smooth` gated inside `@media (prefers-reduced-motion: no-preference)`). Desktop (`>=1024px`) displays 2 complete cards simultaneously and steps 1 card per click with bounded ends (zero empty slide).
  - Package option `radiogroup` buttons adapt cleanly (`grid-cols-3` for 3-option cards, `grid-cols-2 sm:grid-cols-4` for 4-option cards), using warm-stone (`bg-background text-ink`) + `4px` left electric-blue indicator bar (`bg-accent`) for the selected state, and `tabular-nums` for dynamic AUD (`A$`) pricing readouts.
- **Text Wrapping**: Apply `text-balance` (`text-wrap: balance`) selectively on short multi-line display headings (`<h2>`) and `text-pretty` (`text-wrap: pretty`) on multi-line body paragraphs and blockquotes to avoid orphaned words.

---

## 5. Motion Utilities & Estimated Easing

- **Signature Button Bar-Swap Hover** (`.btn-ref-bar`, `.btn-ref-padding` in `src/app/globals.css`): Recreates the reference's `4px × 24px` left vertical indicator pill expanding into the full background while the background collapses into a `4px` right-side bar, inverting text and surface colors. *(Estimated: `280ms cubic-bezier(0.22, 1, 0.36, 1)` approximates Framer's spring physics without adding an animation library.)*
- **Coaching Highlights / Stats Ticker Marquee** (`.marquee-track`, `.marquee-duplicate`, `.marquee-toggle`, `@keyframes marquee-scroll` in `src/app/globals.css`): Compositor-only `translate3d(-50%, 0, 0)` horizontal scroll (`32s linear infinite`), enabled strictly inside `@media (prefers-reduced-motion: no-preference)`. Pauses on hover, focus-within, or `data-paused="true"` (via keyboard-accessible Pause/Play toggle). Under `prefers-reduced-motion: reduce`, renders as a clean wrapped static list with the duplicate track and toggle hidden.
- **Floating Nav Dropdown Entrance** (`.animate-nav-menu`, `@keyframes nav-menu-in`): `200ms cubic-bezier(0.22, 1, 0.36, 1)` subtle vertical + scale entrance from `top center`, disabled under `prefers-reduced-motion: reduce`.
- **Coach Signature Stroke Draw** (`.signature-svg`, `.signature-path`, `@keyframes signature-draw` in `src/app/globals.css`): One-time staggered SVG `stroke-dashoffset` draw (`pathLength="1"`, `cubic-bezier(0.22, 1, 0.36, 1)`) enabled strictly inside `@media (prefers-reduced-motion: no-preference)` when `data-state="drawn"` is set on viewport entry. Defaults to static visible (`stroke-dashoffset: 0; opacity: 1`) for SSR and `prefers-reduced-motion: reduce`.
- **Accessibility**: `@media (prefers-reduced-motion: reduce)` disables smooth scroll, marquee motion, dropdown entrance, signature draw animation, and bar-swap transitions.

---

## 6. Foundational Shared & Layout Components (`src/components/ui/`, `src/components/layout/`)

| Component | File | Purpose |
| :--- | :--- | :--- |
| `Button` | `src/components/ui/Button.jsx` | Reference `48px` primary/secondary CTA with signature bar-swap hover (`Link`, `<a>`, or `<button>`) |
| `Container` | `src/components/ui/Container.jsx` | Reference max-width wrapper (`1440px`, `1280px`, `1080px`, `768px`, `600px`) |
| `Section` | `src/components/ui/Section.jsx` | Semantic `<section>` handling reference surface alternation (`light`, `white`, `dark`, `warm`) and responsive padding |
| `Eyebrow` | `src/components/ui/Eyebrow.jsx` | Uppercase `Geist 500 14px` label primitive |
| `SectionHeader` | `src/components/ui/SectionHeader.jsx` | Reusable Eyebrow + responsive `Oswald 700` H2 + optional body description |
| `Header` | `src/components/layout/Header.jsx` | Fixed floating top-left pill (`182×44px`, `12px` radius, `44×32px` morphing pill toggle) + `#212727` expandable dropdown (`16px` radius, `12px` padding) across all viewports |
| `Footer` | `src/components/layout/Footer.jsx` | Global warm-stone (`#eff0e9`) footer with coach identity, 2×4 internal nav, verified `@coachvasso` Instagram link, full-width `JOEL VASSOS` wordmark, dynamic copyright, and `Designed & Developed by Coach Rise` credit |
| `BackToTopButton` | `src/components/layout/BackToTopButton.jsx` | Semantic `<button>` scrolling smoothly to `y = 0` with `prefers-reduced-motion: reduce` fallback |
