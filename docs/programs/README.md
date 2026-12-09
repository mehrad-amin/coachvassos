# Program Pages Documentation

Tracks the shared dynamic program template (`src/app/programs/[slug]/page.jsx`) and all 6 program routes.

## Program Route Inventory

| # | Route | Reference Mid-Page CTA | Special Notes | Status | Verified |
| :-: | :--- | :--- | :--- | :--- | :---: |
| 1 | `/programs/1-on-1-personal-training` | `Book a Free Intro Call` (`#contact`) | In-person coaching; check location fit in form | Not Started | No |
| 2 | `/programs/online-coaching` | `Apply for Online Coaching` (`#contact`) | Remote coaching; timezone-friendly | Not Started | No |
| 3 | `/programs/12-week-strength-build` | `Start the 12-Week Build` (`#contact`) | Structured 12-week strength block | Not Started | No |
| 4 | `/programs/body-recomposition-program` | *(Missing on reference)* | Standardize to include `"What's included"` & CTA | Not Started | No |
| 5 | `/programs/athletic-conditioning` | *(Missing on reference)* | Standardize to include `"What's included"` & CTA | Not Started | No |
| 6 | `/programs/transformation-program` | `Apply for the Program` (`#contact`) | Notes *"Limited to 8 clients per intake"* | Not Started | No |

## Shared Page Architecture (Planned for Phase 4)
All 6 pages will render from one reusable template driven by `src/data/programs.js`:
1. **Program Banner** (title, summary, hero visual)
2. **Overview & `"What's included"`** checklist
3. **Mid-page CTA** scrolling smoothly to `#contact`
4. **Client Result Spotlight** (program-specific testimonial/outcome)
5. **`"Ready to Begin?"` Inquiry Form** (`#contact`) with `Program interest` auto-preselected to the current program
6. **`"Other programs"` Cross-Links** + `"Explore All"` → `/#programs`
