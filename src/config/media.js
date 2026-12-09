/**
 * Centralized Media Asset Registry.
 *
 * Asset Priority Policy:
 * 1. Real coach photography & videos supplied by the project owner.
 * 2. Permitted reference website assets where appropriate.
 * 3. Clearly marked placeholders until final assets are supplied.
 *
 * Original untouched master files are preserved in `assets/source/`.
 * Only web-optimized production copies live under `public/`.
 */

export const mediaAssets = {
  videos: {
    coachCablePushdown: {
      src: '/videos/coach-training-cable-pushdown.mp4',
      poster: '/images/coach/coach-training-cable-pushdown-poster.jpg',
      width: 720,
      height: 1280,
      aspectRatio: '9/16',
      durationSeconds: 14.21,
      muted: true,
      alt: 'Fitness coach performing cable tricep pushdowns in the gym',
      notes:
        'Portrait 9:16 web-optimized muted MP4 (1.45 MB, stripped audio, faststart). Placement to be confirmed during Phase 4/5 reference inspection.',
    },
  },

  results: {
    transformation01: {
      src: '/images/results/transformation-comparison-01.jpg',
      width: 640,
      height: 640,
      aspectRatio: '1/1',
      format: 'side-by-side',
      alt: 'Before and after upper-body physique transformation comparison',
      verifiedClaim: false,
    },
    transformation02: {
      src: '/images/results/transformation-comparison-02.jpg',
      width: 640,
      height: 640,
      aspectRatio: '1/1',
      format: 'side-by-side',
      alt: 'Before and after full-body physique transformation comparison',
      verifiedClaim: false,
    },
  },

  coach: {
    heroPortrait: null, // To be assigned in Phase 4 after reference Hero inspection
    aboutPortrait: null, // To be assigned in Phase 5 after reference About inspection
  },

  programs: {
    '1-on-1-personal-training': null,
    'online-coaching': null,
    '12-week-strength-build': null,
    'body-recomposition-program': null,
    'athletic-conditioning': null,
    'transformation-program': null,
  },
};
