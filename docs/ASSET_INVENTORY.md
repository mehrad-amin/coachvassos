# Asset Inventory & Media Strategy

Tracks all real fitness-coach media assets, preserved untouched source masters, web-optimized production copies, placement evaluations, and missing asset needs.

**Last Updated**: 2026-12-09

---

## Asset Priority Policy
1. **Real coach photography & videos** supplied by the project owner.
2. **Permitted reference website assets** (`https://trainer-sgs.framer.website/`) where appropriate.
3. **Clearly documented placeholders** only when neither source provides a suitable asset.

> **Safety Rule**: Original user-supplied master files are stored untouched in `assets/source/` (outside `public/`). Only web-optimized production copies are placed in `public/`.

---

## 1. Supplied Video Assets

| Asset Name | Master Path (Untouched) | Production Path | Technical Specs | Quality & Imperfections | Placement Evaluation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Coach Cable Pushdown Clip** (`trainer-video-02-clean.mp4`) | `assets/source/videos/trainer-video-02-clean.mp4` (`11.64 MB`, `6.55 Mbps`, H.264 + AAC audio) | `public/videos/coach-training-cable-pushdown.mp4` (`1.45 MB`, ~`816 kbps`, H.264 `yuv420p`, `faststart`, audio stripped) + Poster: `public/images/coach/coach-training-cable-pushdown-poster.jpg` (`149 KB`) | `720 × 1280` (9:16 portrait), `30 fps`, `14.21 s` | Clean action footage of coach performing cable tricep pushdowns. Subtle residual inpainting blur where original text overlay was removed; gym-goer walks behind coach during first 3 s. Original audio contained explicit music lyrics and was stripped (`-an`) for muted web playback. | **Not ideal for a full-bleed widescreen desktop Hero background** due to `9:16` vertical aspect ratio. Strong candidate for a portrait media frame in **Hero** (only if reference Hero uses a portrait card — confirm in Phase 4) or **About (`#author`) / Mobile showcase** in Phase 5. |

---

## 2. Supplied Before & After Transformation Images

| Asset Name | Master Path (Untouched) | Production Path | Specs | Visual Content | Usage & Integrity Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Transformation Comparison 01** | `assets/source/images/transformation-comparison-01-original.jpg` | `public/images/results/transformation-comparison-01.jpg` | `640 × 640` (1:1), `50.6 KB`, JPEG | Side-by-side before/after comparison of a client (face obscured for privacy) showing upper-body/arm muscle definition improvement. | Already combined side-by-side (`320 px` per half). Preserve side-by-side format or evaluate against reference `#results` layout in Phase 5. **Do not fabricate client name or timeframe** until verified by project owner. |
| **Transformation Comparison 02** | `assets/source/images/transformation-comparison-02-original.jpg` | `public/images/results/transformation-comparison-02.jpg` | `640 × 640` (1:1), `51.9 KB`, JPEG | Side-by-side before/after full-body physique comparison showing fat loss and abdominal/arm definition. | Already combined side-by-side (`320 px` per half). **Do not fabricate attribution or timeframe** until verified by project owner. |

---

## 3. Directory Organization (`public/`)

```text
public/
├── images/
│   ├── coach/
│   │   └── coach-training-cable-pushdown-poster.jpg
│   ├── general/
│   ├── programs/
│   └── results/
│       ├── transformation-comparison-01.jpg
│       └── transformation-comparison-02.jpg
└── videos/
    └── coach-training-cable-pushdown.mp4
```

---

## 4. Missing / Needed Coach Assets & Verified Copy
The following items are not yet supplied and currently use clearly marked placeholders in `src/config/site.js` and `src/data/`:
- [ ] Coach full name, brand name, verified credentials, and bio copy
- [ ] Coach portrait photo(s) for Hero and About (`#author`) sections
- [ ] Verified contact details (email, phone, location/studio address, social links)
- [ ] Verified captions/attribution (if any) for the two supplied transformation comparisons
- [ ] Verified client testimonials and rating count (if applicable)
- [ ] Program-specific photography (or decision to use permitted reference imagery)
- [ ] Coach's Cal.com booking URL (for Phase 9 only)
