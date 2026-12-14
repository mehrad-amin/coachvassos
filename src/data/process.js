/**
 * Four-Step Coaching Process Data Module (`#process`).
 *
 * PROVISIONAL PORTFOLIO-DEMO COPY:
 * Describes the intended coaching journey for Joel Vassos (@coachvasso) without
 * promising unverified deliverables (no free strategy call, response-time SLA,
 * check-in frequency, specific app, or guaranteed outcomes). Final wording
 * awaits Joel Vassos's confirmation prior to live launch.
 *
 * Reusable Architecture Note:
 * Swap this module to customize the coaching process for another Coach Rise client.
 */

export const processContent = {
  eyebrow: 'How It Works',
  heading: 'A Clearer Path to Your Stronger Self.',
  description:
    'From your first application to a more structured approach to training, every step has a purpose.',
  cta: {
    label: 'Apply for 1:1 Coaching',
    href: '/#contact',
  },
  tablistLabel: 'Coaching process steps',
  publicationStatus: 'provisional-pending-coach-confirmation',
};

export const processSteps = [
  {
    id: 'step-1',
    step: '01',
    label: 'Step 1',
    title: 'Apply & Share Your Goals',
    description:
      'Tell Joel what you want to achieve, where you are right now, and what you want to change about your training.',
  },
  {
    id: 'step-2',
    step: '02',
    label: 'Step 2',
    title: 'Understand Your Starting Point',
    description:
      'Your current training routine, experience, lifestyle, schedule, and goals help establish the right direction for your coaching.',
  },
  {
    id: 'step-3',
    step: '03',
    label: 'Step 3',
    title: 'Build Your Coaching Plan',
    description:
      'Your training and nutrition approach is structured around your individual needs, priorities, and available time.',
  },
  {
    id: 'step-4',
    step: '04',
    label: 'Step 4',
    title: 'Train, Progress & Adapt',
    description:
      'Put your plan into action, stay focused on your goals, and make practical adjustments as your needs and progress evolve.',
  },
];
