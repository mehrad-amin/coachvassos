/**
 * Programs Data Module.
 *
 * Preserves all 6 routes from the reference website:
 * 1. /programs/1-on-1-personal-training
 * 2. /programs/online-coaching
 * 3. /programs/12-week-strength-build
 * 4. /programs/body-recomposition-program
 * 5. /programs/athletic-conditioning
 * 6. /programs/transformation-program
 *
 * Detailed copy and verified program specifics will be populated/refined
 * during Phase 5 (Homepage Programs) and Phase 6 (Program Pages).
 */

export const programs = [
  {
    slug: '1-on-1-personal-training',
    title: '1-on-1 Personal Training',
    shortSummary:
      'Hands-on in-person coaching with real-time form feedback, customized programming, and direct accountability.',
    format: 'In-Person',
    duration: 'Ongoing',
    midPageCtaLabel: 'Book a Free Intro Call',
    included: [
      'Customized strength & conditioning plan',
      'Live technique coaching and progression tracking',
      'Practical nutrition guidance tailored to your routine',
      'Weekly progress reviews and plan adjustments',
    ],
    idealFor:
      'Clients who want dedicated in-person guidance, accountability, and hands-on form refinement.',
    intakeNote: null,
  },
  {
    slug: 'online-coaching',
    title: 'Online Coaching',
    shortSummary:
      'Structured remote coaching with personalized workouts, video form reviews, and ongoing check-ins from anywhere.',
    format: 'Online',
    duration: 'Ongoing',
    midPageCtaLabel: 'Apply for Online Coaching',
    included: [
      'Personalized training program built around your equipment',
      'Nutrition targets and sustainable habit structure',
      'Weekly check-ins with video form analysis',
      'Direct coach messaging for ongoing support',
    ],
    idealFor:
      'Busy professionals and remote trainees who want expert programming and accountability on their own schedule.',
    intakeNote: null,
  },
  {
    slug: '12-week-strength-build',
    title: '12-Week Strength Build',
    shortSummary:
      'A focused 12-week progressive overload block designed to build measurable strength and lean muscle mass.',
    format: 'In-Person or Online',
    duration: '12 Weeks',
    midPageCtaLabel: 'Start the 12-Week Build',
    included: [
      'Periodized 12-week strength progression block',
      'Compound lift technique feedback and load tracking',
      'Recovery and protein-focused nutrition guidelines',
      'Bi-weekly performance benchmarks',
    ],
    idealFor:
      'Lifters ready to break strength plateaus with a clear, structured 12-week training cycle.',
    intakeNote: null,
  },
  {
    slug: 'body-recomposition-program',
    title: 'Body Recomposition Program',
    shortSummary:
      'Reduce body fat while building and preserving lean muscle through calibrated training and sustainable nutrition.',
    format: 'In-Person or Online',
    duration: '12–16 Weeks',
    midPageCtaLabel: 'Apply for Body Recomposition',
    included: [
      'Hypertrophy-focused resistance training plan',
      'Calibrated calorie and macro framework without crash dieting',
      'Bi-weekly physique and measurement check-ins',
      'Ongoing adjustments as your body composition shifts',
    ],
    idealFor:
      'Clients looking to lean out, build definition, and establish habits they can maintain long-term.',
    intakeNote: null,
  },
  {
    slug: 'athletic-conditioning',
    title: 'Athletic Conditioning',
    shortSummary:
      'Develop power, work capacity, mobility, and injury resilience with performance-driven conditioning.',
    format: 'In-Person or Online',
    duration: '8–12 Weeks',
    midPageCtaLabel: 'Start Athletic Conditioning',
    included: [
      'Strength, speed, and energy-system conditioning blocks',
      'Mobility and joint-resilience warm-up protocols',
      'Performance tracking and fatigue management',
      'Sport- or goal-specific conditioning progressions',
    ],
    idealFor:
      'Active adults and recreational athletes who want to move better, feel stronger, and boost stamina.',
    intakeNote: null,
  },
  {
    slug: 'transformation-program',
    title: 'Transformation Program',
    shortSummary:
      'High-touch coaching combining structured training, nutrition strategy, and weekly accountability for lasting change.',
    format: 'In-Person or Online',
    duration: '16 Weeks',
    midPageCtaLabel: 'Apply for the Program',
    included: [
      'Comprehensive onboarding assessment and goal roadmap',
      'Custom training and nutrition phases',
      'High-touch weekly check-ins and accountability',
      'Long-term maintenance exit plan',
    ],
    idealFor:
      'Committed individuals ready for a structured, high-accountability physique and lifestyle overhaul.',
    intakeNote: '[PLACEHOLDER — Confirm intake cap with coach if applicable]',
  },
];

export function getProgramBySlug(slug) {
  return programs.find((program) => program.slug === slug) || null;
}
