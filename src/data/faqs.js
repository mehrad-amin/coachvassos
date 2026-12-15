/**
 * Frequently Asked Questions Data Module (`#faq`).
 *
 * PROVISIONAL PORTFOLIO-DEMO COPY:
 * Written specifically for Joel Vassos (`@coachvasso`, Online Fitness Coach)
 * grounded strictly in verified identity and core coaching scope (1:1 online
 * coaching to build muscle, lose fat, and get stronger).
 *
 * Content accuracy safeguards:
 * - Zero fabricated policies (no refund, cancellation, or billing terms).
 * - Zero unverified operational promises (no free strategy call, response-time
 *   SLA, fixed check-in frequency, specific app/messaging tool, or onboarding
 *   timeline).
 * - Zero guaranteed physical outcomes, medical/injury claims, or unverified
 *   credentials.
 * - Does not present provisional demo pricing from `#programs` as final terms.
 *
 * Reusable Architecture Note:
 * Swap `faqContent` and `faqs` per fitness-coach client without modifying
 * `src/components/sections/FAQ.jsx` or `src/components/sections/FAQAccordion.jsx`.
 */

export const faqContent = {
  eyebrow: 'Common Questions',
  heading: 'Frequently Asked Questions',
  description:
    'Clear answers to the most common questions about 1:1 online coaching with Joel before you apply.',
  publicationStatus: 'provisional-pending-coach-confirmation',
  closingCta: {
    heading: 'Still have questions?',
    description:
      'Share your goals and current routine through the contact section below and Joel will help you work out the right next step.',
    buttonLabel: 'Get In Touch',
    buttonHref: '/#contact',
  },
};

export const faqs = [
  {
    id: 'what-is-included',
    question: 'What does 1:1 online coaching with Joel include?',
    answer:
      '1:1 online coaching brings together structured training programming, practical nutrition guidance, and ongoing coaching support tailored to your goals—whether you want to build muscle, lose fat, or get stronger. Rather than following a generic plan alone, you work directly with Joel so your training and nutrition stay aligned as you progress.',
  },
  {
    id: 'suitable-for-beginners',
    question: 'Is online coaching suitable if I am a beginner?',
    answer:
      'Yes. You do not need years of gym experience to get started. Your training plan is built around your current ability, confidence level, and familiarity with the gym so you can learn the fundamentals properly and build momentum at a sustainable pace.',
  },
  {
    id: 'experienced-lifters',
    question: 'Can I still benefit if I already have training experience?',
    answer:
      'Yes. Online coaching also works well for experienced lifters who have hit a plateau or want clearer structure. Instead of guessing what to change next, your training and nutrition are organised around purposeful progression so your effort translates into measurable strength and physique improvements.',
  },
  {
    id: 'build-muscle-lose-fat',
    question: 'Can I build muscle and lose fat through online coaching?',
    answer:
      'Yes. Depending on your starting point and priorities, your coaching plan is structured around fat loss, muscle growth, strength progression, or a phased combination over time. Every approach focuses on realistic habits and consistent execution rather than extreme short-term fixes.',
  },
  {
    id: 'gym-and-equipment',
    question: 'Do I need a full gym membership or specific equipment?',
    answer:
      'Not necessarily. While many clients train in a commercial gym, your program is designed around the equipment you actually have access to—whether that is a full gym or a simpler setup. You share your training environment when you apply so every exercise fits what is available to you.',
  },
  {
    id: 'busy-schedule-lifestyle',
    question: 'Will the training and nutrition fit around a busy schedule?',
    answer:
      'Yes. A plan only works if you can follow it consistently. Your training days, session structure, and nutrition approach are built around your weekly schedule, lifestyle commitments, and preferences rather than forcing you into an unrealistic routine.',
  },
  {
    id: 'how-to-get-started',
    question: 'How does my plan adapt over time, and how do I get started?',
    answer:
      'As your strength improves, your body responds, or your routine shifts, Joel adjusts your training and nutrition so you keep moving forward. To get started, submit your details and goals in the Contact section below so Joel can review where you are at and guide you on the next step.',
  },
];
