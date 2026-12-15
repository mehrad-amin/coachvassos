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
    // Phase 2.5 — Five newly prepared production clips from assets/source/videos/
    frontRaisesHero: {
      src: '/videos/coach-front-raises-hero.mp4',
      poster: '/images/video-posters/coach-front-raises-hero-poster.jpg',
      width: 1280,
      height: 738,
      aspectRatio: '16/9',
      durationSeconds: 16.0,
      muted: true,
      sourceMaster: 'assets/source/videos/Front raises .mp4',
      sourceTimeRange: '00:00:08–00:00:24',
      recommendedPlacement: 'Desktop Hero candidate (confirm against reference Hero in Phase 4)',
      alt: 'Fitness coach performing single-arm cable front raises in the gym',
    },
    chestFly: {
      src: '/videos/coach-chest-fly.mp4',
      poster: '/images/video-posters/coach-chest-fly-poster.jpg',
      width: 720,
      height: 960,
      aspectRatio: '3/4',
      durationSeconds: 14.0,
      muted: true,
      sourceMaster: 'assets/source/videos/Flies.mp4',
      sourceTimeRange: '00:00:08–00:00:22',
      recommendedPlacement: 'Portrait program card / Mobile Hero or Training showcase',
      alt: 'Fitness coach performing seated machine chest flies',
    },
    tricepsPushdown: {
      src: '/videos/coach-triceps-pushdown.mp4',
      poster: '/images/video-posters/coach-triceps-pushdown-poster.jpg',
      width: 720,
      height: 960,
      aspectRatio: '3/4',
      durationSeconds: 14.01,
      muted: true,
      sourceMaster: 'assets/source/videos/Trice push down.mp4',
      sourceTimeRange: '00:00:09–00:00:23',
      recommendedPlacement: 'About the Coach / Portrait training showcase / Mobile Hero candidate',
      alt: 'Fitness coach performing standing cable tricep pushdowns',
    },
    cableBicepCurl: {
      src: '/videos/coach-cable-bicep-curl.mp4',
      poster: '/images/video-posters/coach-cable-bicep-curl-poster.jpg',
      width: 720,
      height: 960,
      aspectRatio: '3/4',
      durationSeconds: 14.0,
      muted: true,
      sourceMaster: 'assets/source/videos/Cable bicep curl.mp4',
      sourceTimeRange: '00:00:08–00:00:22',
      recommendedPlacement: 'Programs / Strength Build or Training gallery portrait slot',
      alt: 'Fitness coach performing standing cable bicep curls',
    },
    inclineDumbbellRaises: {
      src: '/videos/coach-incline-dumbbell-raises.mp4',
      poster: '/images/video-posters/coach-incline-dumbbell-raises-poster.jpg',
      width: 720,
      height: 830,
      aspectRatio: '720/830',
      durationSeconds: 14.0,
      muted: true,
      sourceMaster: 'assets/source/videos/IMG_0561.mp4',
      sourceTimeRange: '00:00:06–00:00:20',
      recommendedPlacement: 'Supporting square/portrait training card or exercise gallery',
      alt: 'Fitness coach performing chest-supported incline dumbbell lateral raises',
    },

    // Phase 8 — Coaching Benefits central visual from assets/source/videos/IMG_0690.mp4
    benefitsCoach: {
      src: '/videos/coach-joel-benefits.mp4',
      poster: '/images/video-posters/coach-joel-benefits-poster.jpg',
      width: 720,
      height: 960,
      aspectRatio: '3/4',
      durationSeconds: 12.0,
      muted: true,
      sourceMaster: 'assets/source/videos/IMG_0690.mp4',
      sourceTimeRange: '00:00:42–00:00:54',
      recommendedPlacement: 'Coaching Benefits section central vertical visual',
      alt: 'Online fitness coach Joel Vassos facing the camera in the gym during a controlled cable raise set',
    },

    // Phase 1 — Previously prepared cleaned clip (preserved untouched)
    coachCablePushdown: {
      src: '/videos/coach-training-cable-pushdown.mp4',
      poster: '/images/coach/coach-training-cable-pushdown-poster.jpg',
      width: 720,
      height: 1280,
      aspectRatio: '9/16',
      durationSeconds: 14.21,
      muted: true,
      sourceMaster: 'assets/source/videos/trainer-video-02-clean.mp4',
      sourceTimeRange: '00:00:00–00:00:14.21',
      recommendedPlacement: 'Vertical 9:16 mobile/social showcase (secondary to newer crisp 3:4 clips)',
      alt: 'Fitness coach performing cable tricep pushdowns in the gym',
    },
  },

  results: {
    transformation01: {
      src: '/images/results/transformation-comparison-01.jpg',
      width: 640,
      height: 640,
      aspectRatio: '1/1',
      format: 'side-by-side',
      sourceMaster:
        'assets/source/images/transformation-comparison-01-original.jpg',
      alt: 'Before and after side-by-side transformation of an anonymous male coaching client over three months, with face obscured for privacy',
      verifiedClaim: true,
    },
    transformation02: {
      src: '/images/results/transformation-comparison-02.jpg',
      width: 640,
      height: 640,
      aspectRatio: '1/1',
      format: 'side-by-side',
      sourceMaster:
        'assets/source/images/transformation-comparison-02-original.jpg',
      alt: "Before and after side-by-side comparison of online fitness coach Joel Vassos's personal physique transformation following a controlled growth phase",
      verifiedClaim: true,
    },
    transformation03: {
      src: '/images/results/transformation-comparison-03.jpg',
      width: 1122,
      height: 1402,
      aspectRatio: '1122/1402',
      format: 'side-by-side',
      sourceMaster:
        'assets/source/images/transformation-comparison-03-original.jpg',
      alt: "Before and after side-profile transformation of 55-year-old coaching client Brad showing 19.8 kg weight loss from 119.7 kg to 99.9 kg over eight months",
      verifiedClaim: true,
    },
  },

  coach: {
    heroDesktopVideo: 'frontRaisesHero',
    heroMobileVideo: 'tricepsPushdown',
    benefitsVideo: 'benefitsCoach',
    aboutPortrait: {
      src: '/images/coach/joel-vassos-about.jpg',
      width: 1200,
      height: 1144,
      aspectRatio: '1200/1144',
      objectPosition: '46% 24%',
      sourceMaster: 'assets/source/videos/Trice push down.mp4',
      sourceTimestamp: '00:00:14.5',
      alt: 'Online fitness coach Joel Vassos performing standing cable tricep pushdowns in the gym',
    },
  },

  programs: {
    'online-coaching': {
      src: '/images/programs/online-coaching.jpg',
      width: 1200,
      height: 800,
      aspectRatio: '3/2',
      objectPosition: '50% 45%',
      sourceType: 'unsplash',
      author: 'Anastase Maragos',
      sourceUrl:
        'https://unsplash.com/photos/person-in-gray-shirt-holding-black-dumbbell-FP7cfYPPUKM',
      license: 'Unsplash License (Free)',
      alt: 'Male athlete lifting a heavy dumbbell from a rack while training independently in a modern gym',
    },
    '1-on-1-personal-training': {
      src: '/images/programs/personal-training.jpg',
      width: 1200,
      height: 675,
      aspectRatio: '16/9',
      objectPosition: '50% 25%',
      sourceType: 'unsplash',
      author: 'Vitaly Gariev',
      sourceUrl:
        'https://unsplash.com/photos/woman-lifting-weights-with-trainer-watching-rD0poLlu57M',
      license: 'Unsplash License (Free)',
      alt: 'Personal trainer observing and coaching a client setting up a barbell lift in a modern gym',
    },
    'custom-training-programme': {
      src: '/images/programs/custom-training-programme.jpg',
      width: 1200,
      height: 798,
      aspectRatio: '3/2',
      objectPosition: '50% 50%',
      sourceType: 'unsplash',
      author: 'Jason Grant',
      sourceUrl:
        'https://unsplash.com/photos/a-row-of-dumbs-in-a-gym-m4Jqyv5VwqY',
      license: 'Unsplash License (Free)',
      alt: 'Neatly aligned rack of progressive knurled steel dumbbells in a strength training gym',
    },
    'hybrid-coaching': {
      src: '/images/programs/hybrid-coaching.jpg',
      width: 1200,
      height: 800,
      aspectRatio: '3/2',
      objectPosition: '50% 60%',
      sourceType: 'unsplash',
      author: 'Marco Angelo',
      sourceUrl:
        'https://unsplash.com/photos/tablet-displays-a-timer-with-workout-equipment-in-background-HgREhsw_bZU',
      license: 'Unsplash License (Free)',
      alt: 'Tablet displaying a structured workout timer on a gym floor beside a kettlebell and conditioning equipment',
    },
  },
};
