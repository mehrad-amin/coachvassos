# Asset Inventory & Media Strategy

Tracks all real fitness-coach media assets, preserved untouched source masters, web-optimized production copies, poster frames, editing timecodes, placement evaluations, and remaining asset needs.

**Last Updated**: 2026-12-15 (Phase 10 — Results & Transformations Imagery)

---

## Asset Priority Policy
1. **Real coach photography & videos** supplied by the project owner.
2. **Permitted reference website assets** (`https://trainer-sgs.framer.website/`) where appropriate.
3. **Clearly documented placeholders** only when neither source provides a suitable asset.

> **Safety Rule**: Original user-supplied master files are stored untouched in `assets/source/` (outside `public/`). Never overwrite, rename, or delete original masters. Production copies live under `public/videos/` and `public/images/video-posters/`.

---

## 1. Phase 2.5 — Newly Supplied Coach Videos (`assets/source/videos/`)

All five expected files were located in `assets/source/videos/` (noting `Front raises .mp4` includes a trailing space before `.mp4`), plus an additional 6th file (`Chest flies.mp4`). All source clips were inspected via `ffprobe` and full-duration contact sheets; all 5 production copies and poster frames were visually verified (beginning, middle, end frames + poster quality).

| Source Master (Untouched) | Source Specs | Production Copy & Poster | Selected Time Range | Output Specs & Size Reduction | Audio Policy | Recommended Placement | Remaining Imperfections |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `assets/source/videos/Front raises .mp4` | `1440×830` (~1.73:1 landscape), `30 fps`, `69.47 s`, `13.79 MB`, H.264 + AAC mono | `public/videos/coach-front-raises-hero.mp4` (`2.06 MB`) + `public/images/video-posters/coach-front-raises-hero-poster.jpg` (`90 KB`) | `00:00:08` – `00:00:24` (`16.0 s`) | `1280×738` (~1.73:1), `30 fps`, H.264 `faststart`, `~1.03 Mbps` (**-85.1%**) | Muted (`-an`) for decorative autoplay; master audio preserved | **Best Desktop Hero candidate** (only widescreen horizontal clip; clean background, strong lighting, centered framing — confirm final fit against reference Hero in Phase 4) | Low-angle ceiling skylights are bright; hero text overlay will need a subtle dark gradient scrim for contrast. |
| `assets/source/videos/Flies.mp4` | `1440×1920` (3:4 portrait), `30 fps`, `50.85 s`, `22.08 MB`, H.264 + AAC mono | `public/videos/coach-chest-fly.mp4` (`1.61 MB`) + `public/images/video-posters/coach-chest-fly-poster.jpg` (`141 KB`) | `00:00:08` – `00:00:22` (`14.0 s`) | `720×960` (3:4), `30 fps`, H.264 `faststart`, `~922 kbps` (**-92.7%**) | Muted (`-an`) for decorative playback; master audio preserved | **Portrait Programs card / Mobile training showcase** | `POWERHOUSE GYM` wall branding is visible in background (authentic gym environment, preserved per policy). |
| `assets/source/videos/Trice push down.mp4` | `1440×1920` (3:4 portrait), `29.97 fps`, `28.96 s`, `11.05 MB`, H.264 + AAC mono | `public/videos/coach-triceps-pushdown.mp4` (`1.25 MB`) + `public/images/video-posters/coach-triceps-pushdown-poster.jpg` (`143 KB`) | `00:00:09` – `00:00:23` (`14.01 s`) | `720×960` (3:4), `29.97 fps`, H.264 `faststart`, `~715 kbps` (**-88.7%**) | Muted (`-an`) for decorative playback; master audio preserved | **Mobile Hero candidate / About the Coach (`#author`) portrait video** (clean full-body side profile, zero bystanders) | None significant; very clean framing and lighting. |
| `assets/source/videos/Cable bicep curl.mp4` | `1440×1920` (3:4 portrait), `30 fps`, `26.29 s`, `10.09 MB`, H.264 + AAC mono | `public/videos/coach-cable-bicep-curl.mp4` (`1.33 MB`) + `public/images/video-posters/coach-cable-bicep-curl-poster.jpg` (`142 KB`) | `00:00:08` – `00:00:22` (`14.0 s`) | `720×960` (3:4), `30 fps`, H.264 `faststart`, `~758 kbps` (**-86.9%**) | Muted (`-an`) for decorative playback; master audio preserved | **Programs (`12-Week Strength Build` / `1-on-1`) or Training showcase portrait slot** | Distant gym member visible briefly in far background; not distracting. |
| `assets/source/videos/IMG_0561.mp4` | `858×988` (~0.87:1 near-square), `30 fps`, `32.57 s`, `4.09 MB`, H.264 + AAC mono | `public/videos/coach-incline-dumbbell-raises.mp4` (`1.13 MB`) + `public/images/video-posters/coach-incline-dumbbell-raises-poster.jpg` (`76 KB`) | `00:00:06` – `00:00:20` (`14.0 s`) | `720×830` (~0.87:1), `30 fps`, H.264 `faststart`, `~646 kbps` (**-72.4%**) | Muted (`-an`) for decorative playback; master audio preserved | **Supporting near-square training card / optional exercise gallery** (Note: visual inspection confirmed this is chest-supported dumbbell lateral raises, not a talking intro) | Noticeable overhead skylight glare/haze directly behind the coach's head. |
| `assets/source/videos/Chest flies.mp4` *(Additional 6th master found)* | `1438×1554` (~0.93:1 near-square), `29.97 fps`, `38.04 s`, `11.59 MB`, H.264 + AAC mono | *No redundant production copy created* | N/A | Preserved untouched as alternate source | N/A | **Reserve only** — `Flies.mp4` covers the same exercise with cleaner lighting (no upper-left lens glare) and fuller 3:4 framing. | Strong overhead lens glare spot in upper-left corner. |

### Hero Candidate Recommendation
- **Desktop Hero Candidate**: `public/videos/coach-front-raises-hero.mp4` (`1280×738`, ~1.73:1 landscape, `2.06 MB`). It is the only genuine horizontal widescreen clip, has zero bystanders in the `00:00:08–00:00:24` cut, strong centered subject visibility, and clean overhead architectural lines. Final Hero placement will still be confirmed against the reference Hero layout during Phase 4.
- **Mobile Hero Candidate** (if mobile Hero uses a portrait video): `public/videos/coach-triceps-pushdown.mp4` (`720×960`, 3:4 portrait, `1.25 MB`) — crisp full-body profile, zero bystanders, and clean gym backdrop.
- **Performance Rule**: Do **not** embed all five videos as autoplaying elements simultaneously. Use at most one decorative Hero video (with `muted`, `playsInline`, `poster`, and `prefers-reduced-motion` fallback) and use posters or selective lazy-loaded clips for secondary sections.

---

## 1B. Phase 8 — Coaching Benefits Video (`assets/source/videos/IMG_0690.mp4`)

Prepared exclusively for the central vertical visual in the Coaching Benefits section (`#benefits` / `#process` reference equivalent). Original source master preserved untouched with its original audio.

| Field | Details |
| :--- | :--- |
| **Source Master (Untouched)** | `assets/source/videos/IMG_0690.mp4` |
| **Source Specs** | `1440×1920` (3:4 portrait), `30 fps`, `71.57 s`, `31.71 MB` (`33,246,741` bytes), H.264 High L5.0 (`yuvj420p`) + AAC mono (`44.1 kHz`, `128 kbps`) |
| **Selected Segment** | `00:00:42` – `00:00:54` (`12.0 s`) — chosen after inspecting the full-duration and 1-fps `39s–55s` contact sheets for Joel's direct camera-facing presence, warm natural expression, centered upper-body framing, clean gym background, and matching resting-arm posture at start and end for a smooth loop. |
| **Production Video** | `public/videos/coach-joel-benefits.mp4` (`1.16 MB` / `1,215,359` bytes — **-96.34%** vs source) |
| **Output Specs** | `720×960` (3:4 portrait), `30 fps`, H.264 High L4.0 (`yuv420p`, `tv` color range, `+faststart`), `~810 kbps`, **0 audio streams** (`-an`, verified via `ffprobe`) |
| **Poster Image** | `public/images/video-posters/coach-joel-benefits-poster.jpg` (`720×960`, `105 KB` / `107,762` bytes, extracted at `00:00:11.0` of production clip / `00:00:53.0` source — sharp, zero motion blur, zero bystanders, direct camera gaze) |
| **Media Registry Key** | `mediaAssets.videos.benefitsCoach` / `mediaAssets.coach.benefitsVideo` (`src/config/media.js`) |
| **Placement** | Central vertical portrait visual in the Coaching Benefits section (`src/components/sections/CoachingBenefits.jsx`) |

---

## 2. Phase 1 — Previously Existing Cleaned Video (Preserved Untouched)

| Asset Name | Master Path (Untouched) | Production Path | Specs | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Coach Cable Pushdown (Phase 1 Cleaned)** | `assets/source/videos/trainer-video-02-clean.mp4` (`11.64 MB`, `720×1280`, 9:16, `14.21 s`) | `public/videos/coach-training-cable-pushdown.mp4` (`1.45 MB`) + `public/images/coach/coach-training-cable-pushdown-poster.jpg` (`149 KB`) | `720×1280` (9:16 portrait), `30 fps`, muted | Preserved intact from Phase 1. Secondary to the sharper Phase 2.5 `3:4` clips (`coach-triceps-pushdown.mp4`) because of minor residual text-removal blur. |

---

## 3. Supplied Before & After Transformation Images

| Asset Name | Master Path (Untouched) | Production Path | Specs | Usage & Integrity Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Transformation Comparison 01 — Anonymous Client** | `assets/source/images/transformation-comparison-01-original.jpg` | `public/images/results/transformation-comparison-01.jpg` | `640×640` (1:1), `50.6 KB` (`50,553` bytes), JPEG | Pre-combined side-by-side double-biceps comparison (face obscured for privacy). Source-derived timeframe: 3 months; identity withheld. Rendered at natural 1:1 ratio in `#results` Row 1. |
| **Transformation Comparison 02 — Joel Vassos (Personal)** | `assets/source/images/transformation-comparison-02-original.jpg` | `public/images/results/transformation-comparison-02.jpg` | `640×640` (1:1), `51.9 KB` (`51,921` bytes), JPEG | Pre-combined side-by-side physique comparison of Joel Vassos's own controlled growth phase (clearly distinguished from client transformations). Rendered at natural 1:1 ratio in `#results` Row 2. |
| **Transformation Comparison 03 — Brad** | `assets/source/images/transformation-comparison-03-original.jpg` | `public/images/results/transformation-comparison-03.jpg` | `1122×1402` (~4:5), `137.9 KB` (`137,895` bytes), JPEG | Pre-combined side-profile comparison of 55-year-old client Brad (119.7 kg → 99.9 kg, 19.8 kg lost over 8 months). Copied at full quality without recompression; rendered at natural 4:5 ratio in `#results` Row 3 with zero cropping. |

---

## 4. Program Package Imagery (`public/images/programs/` & `public/images/video-posters/`)

| Package | Local Asset Path | Source / Author | License | Visual Fit & Notes |
| :--- | :--- | :--- | :--- | :--- |
| **01 — 1:1 Online Coaching** | `public/images/programs/online-coaching.jpg` (`1200×800`, `112 KB`) | Anastase Maragos — [Unsplash Photo](https://unsplash.com/photos/person-in-gray-shirt-holding-black-dumbbell-FP7cfYPPUKM) | Unsplash License (Free) | Male athlete lifting a dumbbell independently from a gym rack; realistic contrast lighting matching the other package cards (`object-position: 50% 45%`). |
| **02 — 1:1 Personal Training** | `public/images/programs/personal-training.jpg` (`1200×675`, `117 KB`) | Vitaly Gariev — [Unsplash Photo](https://unsplash.com/photos/woman-lifting-weights-with-trainer-watching-rD0poLlu57M) | Unsplash License (Free) | Genuine 1-on-1 barbell coaching scene in a modern gym; zero watermarks or competing gym logos (`object-position: 50% 25%`). |
| **03 — Custom Training Programme** | `public/images/programs/custom-training-programme.jpg` (`1200×798`, `98 KB`) | Jason Grant — [Unsplash Photo](https://unsplash.com/photos/a-row-of-dumbs-in-a-gym-m4Jqyv5VwqY) | Unsplash License (Free) | Dark slate-teal progressive dumbbell rack communicating structured programming without stock-model face confusion (`object-position: 50% 50%`). |
| **04 — Hybrid Coaching** | `public/images/programs/hybrid-coaching.jpg` (`1200×800`, `274 KB`) | Marco Angelo — [Unsplash Photo](https://unsplash.com/photos/tablet-displays-a-timer-with-workout-equipment-in-background-HgREhsw_bZU) | Unsplash License (Free) | Tablet displaying an active interval workout timer on a gym floor beside a kettlebell & conditioning equipment — communicates online programming + in-gym training with zero model confusion (`object-position: 50% 60%`). |

---

## 5. Missing / Needed Coach Assets & Verified Copy
- [ ] Coach full name, brand name, verified credentials, and bio copy
- [ ] Coach portrait photo(s) for Hero / About (`#author`) if static portraits are preferred over video
- [ ] Verified contact details (email, phone, studio/city address, social links)
- [ ] Verified captions/attribution (if any) for the two transformation comparison images
- [ ] Verified client testimonials and rating summary
- [ ] Coach's Cal.com booking URL (for Phase 9 only)
