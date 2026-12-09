# Insights / Blog Documentation

Tracks the local MDX blog system (`/insights` and `/insights/[slug]`), scheduled for **Phase 5**.

## Architecture Rules
- **Local MDX files only** (stored in `content/insights/*.mdx`).
- **No database, paid CMS, or custom admin dashboard**.
- Styling handled exclusively with Tailwind CSS (clean editorial prose styles).

## Routes
| Route | Purpose | Status | Verified |
| :--- | :--- | :--- | :---: |
| `/insights` | Article index listing all published local MDX posts (no form on index) | Not Started | No |
| `/insights/[slug]` | Individual MDX article view + bottom newsletter signup (`"Fitness notes, in your inbox"`) | Not Started | No |

## Reference Article Topics Observed (7 Articles)
*(For structural reference only — original Coach Rise articles will be authored in Phase 5)*
1. Training frequency for muscle & strength gains
2. Why most people quit at week four (consistency systems)
3. Protein intake guidelines
4. Building a sustainable training week
5. Systems vs. motivation
6. Nutrition systems vs. rigid meal plans
7. Breaking strength plateaus

## Article Newsletter Form Spec
- **Location**: Bottom of `/insights/[slug]` article body only.
- **Fields**: Required `Email` input + submit button (`Get updates`).
- **Backend**: UI + client validation in Phase 5; live email-list integration deferred until explicitly approved.
