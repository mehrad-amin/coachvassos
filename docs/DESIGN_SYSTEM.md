# Design System

> **Status**: Phase 1 baseline Tailwind CSS v4 `@theme` placeholder tokens are in place (`src/app/globals.css`). Exact reference visual tokens (colors, font families, type scale, spacing, radii, and motion) will be measured from `https://trainer-sgs.framer.website/` and finalized in **Phase 2 — Design System & Shared Components**.

## Styling Policy (Mandatory)
- **Tailwind CSS exclusively** for layout, typography, spacing, colors, responsive breakpoints, and interactive states.
- **No external CSS frameworks or UI styling libraries** (no Bootstrap, Material UI, Chakra UI, styled-components, etc.).
- **Plain CSS exception**: Permitted only in `src/app/globals.css` for Tailwind `@theme` custom properties, base resets, custom keyframe animations, or browser-specific controls that cannot be cleanly written with Tailwind utilities alone.

## Template Reusability Strategy
To support both the current fitness coach and future Coach Rise clients:
- Define semantic design tokens (`--color-background`, `--color-surface`, `--color-surface-elevated`, `--color-foreground`, `--color-muted`, `--color-accent`, `--color-border`) inside `@theme` in `src/app/globals.css`.
- Keep typography tokens semantic (`--font-display`, `--font-sans`) so rebranding a client requires changing one token block and font import rather than editing individual components.

## Implemented Baseline Tokens (Phase 1 — Temporary Until Phase 2 Measurement)
Defined in `src/app/globals.css`:
- `--color-background: #ffffff`
- `--color-surface: #f5f5f5`
- `--color-surface-elevated: #ececec`
- `--color-foreground: #111111`
- `--color-muted: #525252`
- `--color-accent: #111111`
- `--color-border: #e5e5e5`
- Reduced-motion preference respected (`scroll-behavior: auto` when `prefers-reduced-motion: reduce`).
