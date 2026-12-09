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
  // Primary Fitness Coach Identity (replace placeholders with verified coach info)
  coach: {
    brandName: '[COACH BRAND NAME]',
    fullName: '[COACH FULL NAME]',
    shortName: '[COACH NAME]',
    title: 'Personal Trainer & Online Fitness Coach',
    credentials: '[VERIFIED CREDENTIALS — e.g., Certified Personal Trainer]',
    location: '[CITY, COUNTRY]',
    tagline:
      'Structured training and nutrition coaching built around your goals, schedule, and long-term results.',
    bioSummary:
      '[COACH BIO SUMMARY — Replace with verified biography provided by the fitness coach.]',
    servicesOffered: {
      inPerson: true,
      online: true,
    },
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

  // Social Links (populate with verified coach handles)
  social: [
    { id: 'instagram', label: 'Instagram', href: '', active: false },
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
      { label: 'About', href: '/#author' },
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
    defaultTitle: '[COACH BRAND NAME] — Personal Training & Online Coaching',
    titleTemplate: '%s | [COACH BRAND NAME]',
    description:
      'Personal training, online coaching, strength building, and body recomposition programs tailored to your goals.',
  },
};
