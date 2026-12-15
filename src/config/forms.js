/**
 * Centralized Coaching Application Form Schema, Validation & Normalization.
 *
 * Reusable Architecture Note:
 * All form copy, option lists, stable field IDs, validation rules, and
 * normalized payload builders live here so the Contact section can be
 * adapted for any fitness-coach client or connected to Google Sheets /
 * a future backend without rewriting UI components.
 *
 * Integration Status (Phase 12):
 * - Demo-only frontend submission in memory (zero network requests, zero
 *   external transmission, zero application data persistence).
 * - Future Google Sheets integration is NOT implemented yet; field IDs and
 *   normalized keys are structured for direct column mapping when approved.
 */

export const coachingApplicationConfig = {
  section: {
    id: 'contact',
    eyebrow: '1:1 Online Coaching · @coachvasso',
    heading: 'Apply for Coaching',
    description:
      'Share your goals, training background, and weekly routine so Joel can understand where you are starting from before reaching out.',
    overviewHeading: 'What This Application Covers',
    overviewItems: [
      {
        step: '01',
        title: 'Your Goals & Starting Point',
        description:
          'What you want to achieve, your current fitness level, and the days you can realistically commit.',
      },
      {
        step: '02',
        title: 'Training Setup & Nutrition',
        description:
          'Where you train, any physical limitations to work around, and whether you want nutrition guidance.',
      },
      {
        step: '03',
        title: 'Coaching Fit & Next Steps',
        description:
          'Your preferred coaching plan, app readiness, and when you are looking to get started.',
      },
    ],
    socialPrompt: 'Follow Joel on Instagram',
  },

  card: {
    eyebrow: '1:1 Online Coaching Application',
    title: 'Tell Joel About Your Training',
    subtitle:
      'Complete the four short sections below. Fields marked with * are required.',
    submitLabel: 'Submit Coaching Application',
    demoFootnote:
      'Portfolio demo mode — submitting validates your application locally without transmitting or storing your details.',
  },

  selectedPlan: {
    heading: 'Your Selected Coaching Plan',
    emptyTitle: 'No coaching plan selected yet.',
    emptyDescription:
      'You can complete your application without choosing a plan first, or browse options in the Programs section.',
    changeLinkLabel: 'Change your selection in Programs',
    browseLinkLabel: 'Browse coaching programs',
    preferenceNote:
      'Selecting a plan shares your preference with Joel — it is not a confirmed booking, subscription, or payment.',
  },

  groups: {
    details: {
      index: '01',
      title: 'Your Details',
      description: 'How Joel can reach you and where you are based.',
    },
    goals: {
      index: '02',
      title: 'Your Fitness Goals',
      description: 'What you want to work toward and how often you can train.',
    },
    training: {
      index: '03',
      title: 'Your Training & Lifestyle',
      description:
        'Your training environment, physical considerations, nutrition, and past experience.',
    },
    nextSteps: {
      index: '04',
      title: 'Coaching & Next Steps',
      description: 'How you prefer to work together and your ideal start window.',
    },
  },

  options: {
    fitness_goals: [
      { value: 'lose_body_fat', label: 'Lose body fat / Lean out' },
      { value: 'build_muscle', label: 'Build muscle' },
      { value: 'get_stronger', label: 'Get stronger' },
      { value: 'improve_overall_fitness', label: 'Improve overall fitness' },
      { value: 'build_glutes_lower_body', label: 'Build my glutes / Lower body' },
      { value: 'other', label: 'Other' },
    ],
    fitness_level: [
      { value: 'beginner', label: 'Beginner / New to working out' },
      { value: 'intermediate', label: 'Intermediate' },
      { value: 'advanced', label: 'Advanced' },
      { value: 'not_sure', label: 'Not sure' },
    ],
    training_days_per_week: [
      { value: '2_days', label: '2 days' },
      { value: '3_days', label: '3 days' },
      { value: '4_days', label: '4 days' },
      { value: '5_plus_days', label: '5+ days' },
    ],
    training_location: [
      { value: 'commercial_gym', label: 'Commercial Gym' },
      { value: 'home_gym', label: 'Home Gym (with equipment)' },
      { value: 'at_home_limited', label: 'At Home (limited or no equipment)' },
      { value: 'crossfit_functional', label: 'CrossFit / Functional Fitness Gym' },
      { value: 'other', label: 'Other' },
    ],
    has_physical_limitations: [
      { value: 'no', label: 'No' },
      { value: 'yes', label: 'Yes' },
    ],
    nutrition_guidance: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
      { value: 'not_sure', label: 'Not sure' },
    ],
    current_challenges: [
      { value: 'staying_consistent', label: 'Staying consistent' },
      { value: 'knowing_what_workouts_to_do', label: 'Knowing what workouts to do' },
      { value: 'nutrition', label: 'Nutrition' },
      { value: 'accountability', label: 'Accountability' },
      { value: 'motivation', label: 'Motivation' },
      { value: 'knowing_how_to_eat', label: 'Knowing how to eat' },
      { value: 'other', label: 'Other' },
    ],
    coaching_app_readiness: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
      { value: 'has_questions', label: 'I have questions about how it works' },
    ],
    starting_timeframe: [
      { value: 'asap', label: 'As soon as possible' },
      { value: 'within_2_weeks', label: 'Within the next 2 weeks' },
      { value: 'within_1_month', label: 'Within the next month' },
      { value: 'exploring', label: 'Just exploring my options' },
    ],
  },

  success: {
    eyebrow: 'Demo Submission Complete',
    heading: 'Application Received',
    message:
      'Thanks for taking the time to apply for coaching with Joel. Your application is complete. We appreciate you sharing your goals and training background.',
    disclosure:
      'This is a portfolio demo. Your application details have not been transmitted or stored.',
    resetLabel: 'Submit Another Demo Application',
    returnTopLabel: 'Back to Top',
  },
};

export const INITIAL_APPLICATION_VALUES = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  location: '',
  fitness_goals: [],
  fitness_goals_other: '',
  goal_details: '',
  fitness_level: '',
  training_days_per_week: '',
  training_location: '',
  training_location_other: '',
  has_physical_limitations: '',
  physical_limitations_details: '',
  nutrition_guidance: '',
  current_challenges: [],
  current_challenges_other: '',
  previous_experience: '',
  coaching_app_readiness: '',
  starting_timeframe: '',
  additional_notes: '',
};

/**
 * Field order used to move keyboard focus to the first invalid control on submit.
 */
export const APPLICATION_FIELD_ORDER = [
  'first_name',
  'last_name',
  'email',
  'phone',
  'location',
  'fitness_goals',
  'fitness_goals_other',
  'goal_details',
  'fitness_level',
  'training_days_per_week',
  'training_location',
  'training_location_other',
  'has_physical_limitations',
  'physical_limitations_details',
  'nutrition_guidance',
  'current_challenges',
  'current_challenges_other',
  'previous_experience',
  'coaching_app_readiness',
  'starting_timeframe',
  'additional_notes',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_CHARS_PATTERN = /^[+\d\s().-]+$/;

/**
 * Validate a single field given the full form state (needed for conditional rules).
 * Returns an error string or `''` if valid.
 */
export function validateApplicationField(fieldId, values) {
  const value = values[fieldId];

  switch (fieldId) {
    case 'first_name':
      return value.trim() ? '' : 'Please enter your first name.';

    case 'last_name':
      return value.trim() ? '' : 'Please enter your last name.';

    case 'email': {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(trimmed)) {
        return 'Please enter a valid email address (for example, name@example.com).';
      }
      return '';
    }

    case 'phone': {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your phone number.';
      const digitCount = (trimmed.match(/\d/g) || []).length;
      if (!PHONE_ALLOWED_CHARS_PATTERN.test(trimmed) || digitCount < 6) {
        return 'Please enter a valid phone number (international formats are welcome).';
      }
      return '';
    }

    case 'location':
      return value.trim()
        ? ''
        : 'Please share where you are based (City, State / Region, Country).';

    case 'fitness_goals':
      return Array.isArray(value) && value.length > 0
        ? ''
        : 'Please select at least one fitness goal.';

    case 'fitness_goals_other':
      if (!values.fitness_goals.includes('other')) return '';
      return value.trim()
        ? ''
        : 'Please tell Joel a little about your other fitness goal.';

    case 'goal_details':
      return value.trim()
        ? ''
        : 'Please tell Joel a little more about what you want to accomplish.';

    case 'fitness_level':
      return value ? '' : 'Please select your current fitness level.';

    case 'training_days_per_week':
      return value
        ? ''
        : 'Please select how many days per week you can realistically train.';

    case 'training_location':
      return value ? '' : 'Please select where you will be training.';

    case 'training_location_other':
      return '';

    case 'has_physical_limitations':
      return value
        ? ''
        : 'Please let Joel know whether you have any injuries, pain, or physical limitations.';

    case 'physical_limitations_details':
      if (values.has_physical_limitations !== 'yes') return '';
      return value.trim()
        ? ''
        : 'Please briefly describe any injuries, pain, or limitations Joel should be aware of.';

    case 'nutrition_guidance':
      return value
        ? ''
        : 'Please select whether you would like nutrition guidance included.';

    case 'current_challenges':
      return Array.isArray(value) && value.length > 0
        ? ''
        : 'Please select at least one current challenge.';

    case 'current_challenges_other':
      return '';

    case 'previous_experience':
      return value.trim()
        ? ''
        : 'Please share what you have tried in the past and what has held you back.';

    case 'coaching_app_readiness':
      return value
        ? ''
        : 'Please let Joel know if you are open to using the coaching app.';

    case 'starting_timeframe':
      return value ? '' : 'Please select when you are looking to start.';

    case 'additional_notes':
    default:
      return '';
  }
}

/**
 * Validate the full application form. Returns `{ isValid, errors }`.
 */
export function validateCoachingApplication(values) {
  const errors = {};

  for (const fieldId of APPLICATION_FIELD_ORDER) {
    const message = validateApplicationField(fieldId, values);
    if (message) {
      errors[fieldId] = message;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Build a clean, predictable, Google-Sheets-ready normalized application object.
 *
 * - Excludes stale values from inactive conditional fields (sets to `''`).
 * - Includes `selected_program` nested object from `#programs` selection, or `null`.
 * - Kept in frontend memory only for the Phase 12 portfolio demo.
 */
export function normalizeCoachingApplication(values, selectedPackage = null) {
  const hasFitnessGoalOther = values.fitness_goals.includes('other');
  const hasTrainingLocationOther = values.training_location === 'other';
  const hasPhysicalLimitations = values.has_physical_limitations === 'yes';
  const hasChallengesOther = values.current_challenges.includes('other');

  const selectedProgram =
    selectedPackage && selectedPackage.serviceId && selectedPackage.packageId
      ? {
          program_id: selectedPackage.serviceId,
          program_name: selectedPackage.serviceTitle,
          pricing_option_id: selectedPackage.packageId,
          pricing_option_name: selectedPackage.packageLabel,
          duration: selectedPackage.durationOrSessions || selectedPackage.packageLabel,
          price: selectedPackage.totalPrice,
          currency: selectedPackage.currency || 'AUD',
        }
      : null;

  return {
    selected_program: selectedProgram,
    first_name: values.first_name.trim(),
    last_name: values.last_name.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    location: values.location.trim(),
    fitness_goals: [...values.fitness_goals],
    fitness_goals_other: hasFitnessGoalOther
      ? values.fitness_goals_other.trim()
      : '',
    goal_details: values.goal_details.trim(),
    fitness_level: values.fitness_level,
    training_days_per_week: values.training_days_per_week,
    training_location: values.training_location,
    training_location_other: hasTrainingLocationOther
      ? values.training_location_other.trim()
      : '',
    has_physical_limitations: hasPhysicalLimitations,
    physical_limitations_details: hasPhysicalLimitations
      ? values.physical_limitations_details.trim()
      : '',
    nutrition_guidance: values.nutrition_guidance,
    current_challenges: [...values.current_challenges],
    current_challenges_other: hasChallengesOther
      ? values.current_challenges_other.trim()
      : '',
    previous_experience: values.previous_experience.trim(),
    coaching_app_readiness: values.coaching_app_readiness,
    starting_timeframe: values.starting_timeframe,
    additional_notes: values.additional_notes.trim(),
  };
}

/**
 * Retained optional newsletter config for template compatibility (unused on single-page site).
 */
export const newsletterFormConfig = {
  heading: 'Fitness notes, in your inbox',
  submitLabel: 'Get updates',
  placeholder: 'Enter your email address',
};
