/**
 * Centralized Coaching Services & Packages Data Module (`#programs`).
 *
 * Reusable Architecture Note:
 * All coaching offers, package durations/session counts, AUD prices, inclusions,
 * disclosures, and copy live here — never hardcode prices or service text in JSX.
 *
 * Coach Personalization Status (Joel Vassos — @coachvasso):
 * - `online-coaching`: Verified core service (1:1 online coaching). Package tiers
 *   and AUD prices are PROVISIONAL DEMO VALUES pending Joel's confirmation.
 * - `1-on-1-personal-training`: PROPOSED DEMO SERVICE awaiting Joel's confirmation
 *   (including in-person availability, location, session duration, and rates).
 */

export const PRICING_CURRENCY = {
  code: 'AUD',
  symbol: 'A$',
};

/**
 * Format an Australian dollar amount with `A$` prefix and comma grouping.
 * Preserves two decimal places when fractional (e.g., A$166.50, A$149.92)
 * and omits `.00` for whole numbers (e.g., A$199, A$1,799).
 */
export function formatAud(amount) {
  const isWhole = Number.isInteger(amount);
  const formattedNumber = new Intl.NumberFormat('en-AU', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: isWhole ? 0 : 2,
  }).format(amount);

  return `${PRICING_CURRENCY.symbol}${formattedNumber}`;
}

export const programsSectionContent = {
  id: 'programs',
  eyebrow: 'Coaching Packages · @coachvasso',
  heading: 'Coaching Programs Built Around You',
  description:
    'Personalised coaching designed around your goals, training experience and lifestyle — with the structure and support to help you keep progressing.',
  pricingDisclosure:
    'Illustrative pricing for demonstration. Final packages and rates are subject to coach confirmation.',
  ctaLabel: 'Choose This Package',
  ctaSelectedLabel: 'Package Selected',
  carouselAriaLabel: 'Coaching services and packages',
};

export const programs = [
  {
    id: 'online-coaching',
    slug: 'online-coaching',
    indexLabel: '01',
    title: '1:1 Online Coaching',
    shortTitle: 'Online Coaching',
    badge: 'Core Service · Online',
    isFeaturedService: true,
    serviceStatus: 'verified-core-service',
    pricingStatus: 'provisional-demo',
    mediaKey: 'online-coaching',
    shortSummary:
      'Your training, nutrition guidance and ongoing support — tailored to your goals, your schedule and the way you live.',
    availabilityNote: null,
    includedHeading: "What's Included",
    included: [
      'Personalised training plan',
      'Practical nutrition guidance',
      'Progress monitoring',
      'Programme adjustments',
      'Direct coach support',
      'Accountability and structured progression',
    ],
    selectorLabel: 'Select coaching commitment',
    defaultPackageId: '3-months',
    packages: [
      {
        id: '1-month',
        label: '1 Month',
        shortLabel: '1 Mo',
        durationOrSessions: '1 Month',
        durationMonths: 1,
        totalPrice: 199,
        effectivePrice: 199,
        unitLabel: '/month',
        commitmentNote: '1-month coaching block',
        badge: null,
        savingsAmount: 0,
        savingsText: null,
      },
      {
        id: '3-months',
        label: '3 Months',
        shortLabel: '3 Mos',
        durationOrSessions: '3 Months',
        durationMonths: 3,
        totalPrice: 549,
        effectivePrice: 183,
        unitLabel: '/month',
        commitmentNote: '3-month coaching block',
        badge: 'Popular Choice',
        savingsAmount: 48,
        savingsText: 'Save A$48 vs 1-month rate',
      },
      {
        id: '6-months',
        label: '6 Months',
        shortLabel: '6 Mos',
        durationOrSessions: '6 Months',
        durationMonths: 6,
        totalPrice: 999,
        effectivePrice: 166.5,
        unitLabel: '/month',
        commitmentNote: 'Longer-term 6-month block',
        badge: 'Longer-Term',
        savingsAmount: 195,
        savingsText: 'Save A$195 vs 1-month rate',
      },
      {
        id: '12-months',
        label: '12 Months',
        shortLabel: '12 Mos',
        durationOrSessions: '12 Months',
        durationMonths: 12,
        totalPrice: 1799,
        effectivePrice: 149.92,
        unitLabel: '/month',
        commitmentNote: '12-month coaching block',
        badge: null,
        savingsAmount: 589,
        savingsText: 'Save A$589 vs 1-month rate',
      },
    ],
  },
  {
    id: '1-on-1-personal-training',
    slug: '1-on-1-personal-training',
    indexLabel: '02',
    title: '1:1 Personal Training',
    shortTitle: 'Personal Training',
    badge: 'Proposed Demo · Subject to Availability',
    isFeaturedService: false,
    serviceStatus: 'proposed-pending-coach-confirmation',
    pricingStatus: 'provisional-demo',
    mediaKey: '1-on-1-personal-training',
    shortSummary:
      'Focused, one-to-one training built around your individual goals, with direct coaching, practical guidance and a plan designed to make every session count.',
    availabilityNote:
      'Subject to location and scheduling confirmation. Indicative pricing assumes 60-minute sessions (awaiting coach confirmation).',
    includedHeading: 'Proposed Package Inclusions',
    included: [
      'Individual training sessions',
      'Personalised workout structure',
      'Technique and exercise guidance',
      'Progress reviews',
      'Goal-focused training',
      'Direct coach support during agreed sessions',
    ],
    selectorLabel: 'Select session pack',
    defaultPackageId: '4-sessions',
    packages: [
      {
        id: 'single-session',
        label: 'Single Session',
        shortLabel: '1 Session',
        durationOrSessions: 'Single Session',
        sessionCount: 1,
        totalPrice: 90,
        effectivePrice: 90,
        unitLabel: '/session',
        commitmentNote: '1 × 60-min session (indicative)',
        badge: null,
        savingsAmount: 0,
        savingsText: null,
      },
      {
        id: '4-sessions',
        label: '4 Sessions',
        shortLabel: '4 Pack',
        durationOrSessions: '4 Sessions',
        sessionCount: 4,
        totalPrice: 340,
        effectivePrice: 85,
        unitLabel: '/session',
        commitmentNote: '4-session pack · 60 min each',
        badge: null,
        savingsAmount: 20,
        savingsText: 'Save A$20 vs single sessions',
      },
      {
        id: '8-sessions',
        label: '8 Sessions',
        shortLabel: '8 Pack',
        durationOrSessions: '8 Sessions',
        sessionCount: 8,
        totalPrice: 640,
        effectivePrice: 80,
        unitLabel: '/session',
        commitmentNote: '8-session pack · 60 min each',
        badge: null,
        savingsAmount: 80,
        savingsText: 'Save A$80 vs single sessions',
      },
      {
        id: '12-sessions',
        label: '12 Sessions',
        shortLabel: '12 Pack',
        durationOrSessions: '12 Sessions',
        sessionCount: 12,
        totalPrice: 900,
        effectivePrice: 75,
        unitLabel: '/session',
        commitmentNote: '12-session pack · 60 min each',
        badge: null,
        savingsAmount: 180,
        savingsText: 'Save A$180 vs single sessions',
      },
    ],
  },
];

export function getProgramBySlug(slug) {
  return programs.find((program) => program.slug === slug) || null;
}

export function getPackageSelectionPayload(service, pkg) {
  if (!service || !pkg) return null;

  return {
    serviceId: service.id,
    serviceTitle: service.title,
    serviceStatus: service.serviceStatus,
    packageId: pkg.id,
    packageLabel: pkg.label,
    durationOrSessions: pkg.durationOrSessions,
    totalPrice: pkg.totalPrice,
    formattedTotalPrice: formatAud(pkg.totalPrice),
    effectivePrice: pkg.effectivePrice,
    formattedEffectivePrice: `${formatAud(pkg.effectivePrice)}${pkg.unitLabel}`,
    currency: PRICING_CURRENCY.code,
    currencySymbol: PRICING_CURRENCY.symbol,
    pricingStatus: service.pricingStatus,
    selectedAt: new Date().toISOString(),
  };
}
