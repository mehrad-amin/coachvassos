# Legal Pages & Error Page Documentation

Tracks `/legal/privacy-policy`, `/legal/terms-of-service`, and the custom `404` (`src/app/not-found.jsx`), scheduled for **Phase 6**.

## Page Inventory

| Route | File (Planned) | Purpose | Status | Verified |
| :--- | :--- | :--- | :--- | :---: |
| `/legal/privacy-policy` | `src/app/legal/privacy-policy/page.jsx` | Privacy policy covering inquiry form data, newsletter email handling, and any future booking/analytics tools | Not Started | No |
| `/legal/terms-of-service` | `src/app/legal/terms-of-service/page.jsx` | Coaching website terms of use, fitness/medical disclaimer, and intellectual property notice | Not Started | No |
| `/404` (Not Found) | `src/app/not-found.jsx` | Branded 404 fallback with clear return link to `/` and `/#programs` | Not Started | No |

## Template Reusability Note
Legal pages will read coach name, brand name, contact email, and jurisdiction from `src/config/site.js` so switching clients updates legal copy automatically.
