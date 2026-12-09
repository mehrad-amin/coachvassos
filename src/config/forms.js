/**
 * Inquiry & Newsletter Form Configuration.
 *
 * Implements the approved inquiry form field set:
 * - Full Name (required)
 * - Email (required)
 * - Program Interest (required, auto-preselected on /programs/[slug])
 * - Primary Goal (required)
 * - Training Experience (optional)
 * - Training Format (conditional on coach.servicesOffered)
 * - Message (optional)
 */

export const inquiryFormConfig = {
  submitLabel: 'Send Inquiry',
  primaryGoalOptions: [
    'Build Muscle & Strength',
    'Fat Loss & Body Recomposition',
    'Improve Athletic Performance',
    'General Health & Consistency',
    'Complete Physique Transformation',
  ],
  trainingExperienceOptions: [
    'Beginner (0–1 years)',
    'Intermediate (1–3 years)',
    'Advanced (3+ years)',
    'Returning after a break',
  ],
  trainingFormatOptions: [
    { value: 'in-person', label: 'In-Person Coaching' },
    { value: 'online', label: 'Online Coaching' },
    { value: 'hybrid', label: 'Hybrid (In-Person + Online)' },
  ],
};

export const newsletterFormConfig = {
  heading: 'Fitness notes, in your inbox',
  submitLabel: 'Get updates',
  placeholder: 'Enter your email address',
};
