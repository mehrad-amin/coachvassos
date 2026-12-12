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
    defaultTitle: 'Joel Vassos — Online Fitness Coach',
    titleTemplate: '%s | Joel Vassos',
    description:
      '1:1 online fitness coaching with Joel Vassos to help you build muscle, lose fat, and get stronger.',
  },
};
