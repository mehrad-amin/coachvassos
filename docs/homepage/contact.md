# Contact Section & 1:1 Online Coaching Application Form (`#contact`)

> **Phase**: Phase 12 — Contact Section & Coaching Application Form  
> **Status**: Complete & Browser-Verified (`1440×900`, `1024×768`, `768×900`, `390×844`, `375×812`)  
> **Components**: `src/components/sections/Contact.jsx`, `src/components/sections/CoachingApplicationForm.jsx`  
> **Configuration & Logic**: `src/config/forms.js`  
> **Programs Handoff**: `src/lib/selectedPackage.js`

---

## 1. Visual & Layout Architecture
- **Surface Transition**: Hard horizontal cut from `#faq` (`#eff0e9` warm off-white) to `#contact` (`surface="dark"`, `#364e4f` deep slate-teal), echoing the Framer reference's surface-polarity framing.
- **Desktop (`>=1024px`)**: 2-column layout (`lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]` / `desktop:grid-cols-[minmax(0,440px)_minmax(0,1fr)]`):
  - **Left column (`lg:sticky lg:top-24`)**:
    - Eyebrow (`1:1 Online Coaching · @coachvasso`), `Oswald 700` uppercase `<h2>` (`APPLY FOR COACHING`), and intro copy.
    - **Coach Contact Information Panel (`GET IN TOUCH`, `[data-testid="coach-contact-info"]`)**: Supporting prompt + 4 contact cards with `8px`-rounded `#eff0e9` square icon badges (`Mail`, `MessageCircle`, `MapPin`, `Instagram` Lucide-style SVGs):
      - `Email`: `test@gmail.com` *(temporary demo placeholder — non-clickable text, no `mailto:`)*
      - `WhatsApp`: `+61 400 000 000` *(temporary demo placeholder — non-clickable text, no `tel:`/`wa.me`)*
      - `Location`: `Sydney, Australia` *(temporary city-level demo placeholder — non-clickable text)*
      - `Instagram`: `@coachvasso` *(verified functional external link → `https://www.instagram.com/coachvasso/`)*
      - Subtle demo indication below the list: `Demo contact details — awaiting confirmation`
    - **Application Overview**: Compact 3-step overview (`01`, `02`, `03`).
  - **Right column**: Elevated warm-stone (`#eff0e9`) rounded card (`rounded-[16px]`) containing the live-synced **Selected Coaching Plan** banner and the 4-group single-page coaching application form.
- **Tablet (`768px`) & Mobile (`390px` / `375px`)**: Clean single-column vertical stack (sidebar above form). The 4 contact items render in a compact 2-column grid at `sm:` (`768px`) to prevent excessive sidebar height, and stack 1-column on mobile (`390px`/`375px`). All inputs maintain `>=48px` touch targets and `16px` font size.
- **Replacing Demo Contact Values**: Update `siteConfig.contact` (`email`, `whatsapp`, `location`, `isPlaceholderDemo`) in `src/config/site.js` once Joel Vassos confirms his real contact details.

---

## 2. Implemented Fields & Stable IDs (Future Google Sheets Mapping)

All 17 application questions (21 normalized keys including conditional subfields) use stable snake_case IDs in `src/config/forms.js`:

| # | Group | Field ID | Label | Input Type | Required | Multi-Select | Conditional Rule |
| :-: | :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | A — Your Details | `first_name` | First Name | `text` | Yes | No | — |
| 2 | A — Your Details | `last_name` | Last Name | `text` | Yes | No | — |
| 3 | A — Your Details | `email` | Email Address | `email` | Yes | No | — |
| 4 | A — Your Details | `phone` | Phone Number | `tel` | Yes | No | International formats accepted |
| 5 | A — Your Details | `location` | Where are you based? | `text` | Yes | No | Placeholder: `City, State / Region, Country` |
| 6 | B — Fitness Goals | `fitness_goals` | What is your main fitness goal? | `checkbox` | Yes (≥1) | **Yes** | Values: `lose_body_fat`, `build_muscle`, `get_stronger`, `improve_overall_fitness`, `build_glutes_lower_body`, `other` |
| 6b | B — Fitness Goals | `fitness_goals_other` | Please tell me about your goal. | `text` | Conditional (Yes when visible) | No | Shown only when `fitness_goals` includes `other` |
| 7 | B — Fitness Goals | `goal_details` | Tell me a little more about what you want to accomplish. | `textarea` | Yes | No | Rejects whitespace-only |
| 8 | B — Fitness Goals | `fitness_level` | How would you describe your current fitness level? | `radio` | Yes | No | Values: `beginner`, `intermediate`, `advanced`, `not_sure` |
| 9 | B — Fitness Goals | `training_days_per_week` | How many days per week can you realistically commit to working out? | `radio` | Yes | No | Values: `2_days`, `3_days`, `4_days`, `5_plus_days` |
| 10 | C — Training & Lifestyle | `training_location` | Where will you be training? | `radio` | Yes | No | Values: `commercial_gym`, `home_gym`, `at_home_limited`, `crossfit_functional`, `other` |
| 10b | C — Training & Lifestyle | `training_location_other` | Tell me a little more about your training setup. | `text` | Optional | No | Shown only when `training_location === 'other'` |
| 11 | C — Training & Lifestyle | `has_physical_limitations` | Do you currently have any injuries, pain, or physical limitations that may affect your training? | `radio` | Yes | No | Normalized to boolean (`true` / `false`) |
| 11b | C — Training & Lifestyle | `physical_limitations_details` | Please briefly describe any injuries, pain, or limitations I should be aware of. | `textarea` | Conditional (Yes when visible) | No | Shown only when `has_physical_limitations === 'yes'` |
| 12 | C — Training & Lifestyle | `nutrition_guidance` | Would you like nutrition guidance included with your coaching? | `radio` | Yes | No | Values: `yes`, `no`, `not_sure` |
| 13 | C — Training & Lifestyle | `current_challenges` | What do you struggle with the most right now? | `checkbox` | Yes (≥1) | **Yes** | Values: `staying_consistent`, `knowing_what_workouts_to_do`, `nutrition`, `accountability`, `motivation`, `knowing_how_to_eat`, `other` |
| 13b | C — Training & Lifestyle | `current_challenges_other` | Tell me a little more about your current challenges. | `text` | Optional | No | Shown only when `current_challenges` includes `other` |
| 14 | C — Training & Lifestyle | `previous_experience` | What have you tried in the past, and what do you feel has kept you from reaching your goals? | `textarea` | Yes | No | Rejects whitespace-only |
| 15 | D — Coaching & Next Steps | `coaching_app_readiness` | Are you willing to track your workouts and communicate with me through the coaching app? | `radio` | Yes | No | Values: `yes`, `no`, `has_questions` |
| 16 | D — Coaching & Next Steps | `starting_timeframe` | When are you looking to start? | `radio` | Yes | No | Values: `asap`, `within_2_weeks`, `within_1_month`, `exploring` |
| 17 | D — Coaching & Next Steps | `additional_notes` | Is there anything else you'd like me to know before I reach out? | `textarea` | Optional | No | — |

### Deliberately Omitted Elements
- No newsletter signup, marketing opt-in, or updates checkboxes.
- No unconfirmed pricing question (e.g., `$150/month` investment question omitted per Phase 12 specification).

---

## 3. Validation, Conditional Cleanup & Accessibility
- **Validation Timing**: Validates edited text/textarea fields on `blur`, clears resolved errors live on `input`/`change`, and runs full validation on `submit` (button is never prematurely disabled).
- **Rules**:
  - Required text/textarea fields reject empty or whitespace-only input.
  - `email` validates standard email format (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`).
  - `phone` requires non-empty input with at least 6 digits and international-friendly characters (`+`, digits, spaces, `-`, `(`, `)`).
  - Multi-select groups (`fitness_goals`, `current_challenges`) require at least 1 selected checkbox.
  - Conditional required fields (`fitness_goals_other`, `physical_limitations_details`) validate only when visible.
- **Conditional Stale-Value Cleanup**: When a triggering option (`Other` or `Yes`) is deselected, the dependent input hides immediately, its form state and error are cleared, and `normalizeCoachingApplication()` enforces `""` for inactive conditional fields.
- **Accessibility**: Semantic `<form noValidate>`, `<fieldset>`/`<legend>` groups, `aria-invalid` synchronized with errors, conditional `aria-describedby` linking error IDs only when shown, `aria-controls`/`aria-expanded` on conditional triggers, polite `aria-live="polite"` status announcer, and automatic focus routing to the first invalid control on failed submit.

---

## 4. Programs-to-Contact Integration (`src/lib/selectedPackage.js`)
- On mount, `CoachingApplicationForm` reads the active selection via `readSelectedPackage()` and subscribes to live updates via `subscribeSelectedPackage()`.
- When a visitor selects or updates a package/pricing tier in `#programs`, `[data-testid="selected-coaching-plan"]` displays the exact `serviceTitle`, `durationOrSessions`, `formattedTotalPrice`, and `formattedEffectivePrice`, along with a clear note that selecting a plan is an expression of interest (not a purchase, subscription, or confirmed booking) and a link back to `#programs`.
- If no plan is selected, the form remains fully usable, displays `"No coaching plan selected yet."`, and sets `selected_program: null` in the normalized application object.
- When a plan is selected, `normalizeCoachingApplication()` attaches:
  ```js
  selected_program: {
    program_id,
    program_name,
    pricing_option_id,
    pricing_option_name,
    duration,
    price,
    currency,
  }
  ```

---

## 5. Demo-Only Submission & Future Google Sheets Readiness
- **Current Behavior (Portfolio Demo)**: Submitting a valid application builds the normalized payload in React component state (frontend memory only) and renders the `APPLICATION RECEIVED` confirmation state with an explicit disclosure: *"This is a portfolio demo. Your application details have not been transmitted or stored."*
- **Zero External Transmission / Storage**: No `fetch` / `POST` requests, no Google Sheets / Apps Script, no email API, no CRM, and no `localStorage` / `sessionStorage` / cookie persistence of submitted application details.
- **Future Google Sheets Integration**: **Not implemented.** When Joel approves a live backend/delivery flow, `normalizeCoachingApplication()` already outputs a flat, stable schema (plus `selected_program`) ready to map directly to spreadsheet columns or an API route.
