/**
 * Centralized Site, Coach, and Agency Configuration.
 *
 * Reusable Architecture Note:
 * To rebrand this website for a new fitness-coach client, update this file,
 * src/config/media.js, and the data modules in src/data/.
 *
 * Identity Separation:
 * - `coach` holds the primary fitness coach's identity (the website owner).
 * - `agency` holds Coach Rise attribution (the web design studio).
 */

export const siteConfig = {
  // Primary Fitness Coach Identity (verified details for Joel Vassos; unverified fields remain placeholders)
  coach: {
    brandName: 'Joel Vassos',
    fullName: 'Joel Vassos',
    shortName: 'Joel Vassos',
    title: 'Online Fitness Coach',
    instagramHandle: '@coachvasso',
    credentials: '[VERIFIED CREDENTIALS — Pending Coach Confirmation]',
    location: '[CITY, COUNTRY — Pending Coach Confirmation]',
    tagline:
      'Build muscle, lose fat, and get stronger with structured 1:1 online coaching.',
    bioSummary:
      '[COACH BIO SUMMARY — Replace with verified biography provided by Joel Vassos.]',
    servicesOffered: {
      inPerson: false,
      online: true,
    },
  },

  // Homepage Hero Content (reusable template slot — swap per fitness-coach client)
  hero: {
    eyebrowLines: ['Online Fitness Coach', '1:1 Coaching · @coachvasso'],
    leadIn: '1:1 Online Fitness Coaching',
    headline: 'Build Muscle. Lose Fat. Get Stronger.',
    description:
      'Work directly with Joel Vassos through structured 1:1 online coaching built around your training, nutrition, and long-term progress.',
    yearTop: '20',
    yearBottom: '26',
    displayWordmark: 'Joel Vassos',
    primaryCta: {
      label: 'Apply for 1:1 Coaching',
      // Temporary in-page anchor until Phase 5 (#contact) & Phase 9 verified application/booking destination
      href: '/#contact',
    },
  },

  // Post-Hero Coaching Highlights Ticker (#social-proof)
  // Uses verified Joel Vassos 1:1 online coaching facts (no unverified stats, ratings, or credentials).
  // Reusable template slot: swap with verified stats or coaching highlights per client.
  highlightsTicker: {
    ariaLabel: 'Coaching highlights',
    items: [
      '1:1 Online Coaching',
      'Muscle & Strength Focused',
      'Sustainable Fat Loss',
      'Tailored Training & Nutrition',
      'Direct Coach Support',
      'Coached by Joel Vassos',
    ],
  },

  // Coach Bio / About Section (#about)
  // PROVISIONAL PORTFOLIO-DEMO COPY: Proposed coaching philosophy & brand positioning
  // pending Joel Vassos's review and approval. Contains zero fabricated history or credentials.
  about: {
    heading: 'Your Coach',
    signatureName: 'Joel Vassos',
    coachName: 'Joel Vassos',
    subtitle: 'Online Fitness Coach · 1:1 Training & Nutrition · @coachvasso',
    lead: 'Structure beats guesswork. Consistency beats motivation.',
    paragraphs: [
      'Building muscle, losing fat, and getting stronger should not require extreme routines you cannot maintain. My 1:1 online coaching is built around clear, purposeful training and practical nutrition that work together — tailored to your goals, your schedule, and how you actually live.',
      'Instead of handing you a generic template and leaving you to figure it out, we work closely through every phase. You get structured programming, straightforward nutrition guidance, and ongoing adjustments as your body responds and your life moves forward.',
      'My goal is not just to tell you what to do — it is to help you understand why it works, stay accountable when motivation dips, and build strength and habits that last.',
    ],
  },

  // Agency Attribution (Coach Rise)
  agency: {
    name: 'Coach Rise',
    tagline: 'Web design studio for fitness & wellness coaches',
    url: '',
    showFooterCredit: true,
  },

  // Contact Details (never reuse reference template developer data)
  contact: {
    email: '[coach@example.com]',
    phone: '[+00 000 000 0000]',
    address: '[STUDIO OR CITY ADDRESS]',
    mapUrl: '',
    responseTime: 'Within 24 hours',
  },

  // Social Links (verified Instagram handle; other channels inactive until confirmed)
  social: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@coachvasso',
      href: 'https://www.instagram.com/coachvasso/',
      active: true,
    },
    { id: 'youtube', label: 'YouTube', href: '', active: false },
    { id: 'tiktok', label: 'TikTok', href: '', active: false },
  ],

  // Booking Integration (deferred until Phase 9 — never reuse template Cal.com URL)
  booking: {
    enabled: false,
    provider: 'cal.com',
    url: '',
    callDurationMinutes: 20,
    ctaLabel: 'Book a Free Strategy Call',
  },

  // Primary Navigation (matches reference site route & anchor map)
  navigation: {
    primary: [
      { label: 'Home', href: '/' },
      { label: 'Programs', href: '/#programs' },
      { label: 'Results', href: '/#results' },
      { label: 'Process', href: '/#process' },
      { label: 'About', href: '/#about' },
      { label: 'FAQs', href: '/#faq' },
      { label: 'Insights', href: '/insights' },
      { label: 'Contact', href: '/#contact' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/legal/privacy-policy' },
      { label: 'Terms of Service', href: '/legal/terms-of-service' },
    ],
  },

  // SEO & Metadata Defaults
  seo: {
    defaultTitle: 'Joel Vassos — Online Fitness Coach',
    titleTemplate: '%s | Joel Vassos',
    description:
      '1:1 online fitness coaching with Joel Vassos to help you build muscle, lose fat, and get stronger.',
  },
};
