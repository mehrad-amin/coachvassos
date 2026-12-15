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

  // Client Testimonials / Feedback Section (#testimonials)
  // SOURCE: Real client messages from Joel Vassos's Instagram "Testimonials" highlight (@coachvasso).
  // PRIVACY & STATUS: All client identities remain strictly anonymous. Publication and reproduction
  // permission are provisional pending Joel Vassos's confirmation for final live launch.
  testimonials: {
    eyebrow: 'Client Feedback · @coachvasso',
    heading: 'Real Words. Real Progress.',
    description:
      'Coaching is about more than following a workout plan — it is about building confidence in the gym, staying consistent when life gets busy, and enjoying the process of getting stronger.',
    footnote:
      'Real client messages from Joel’s coaching community, shared anonymously.',
    publicationStatus: 'provisional-pending-coach-confirmation',
    featured: {
      id: 'confidence-and-independence',
      badge: 'Featured Feedback',
      theme: 'Confidence & Independence',
      messages: [
        "I really loved this week's session. You have really boosted my confidence to do the right things at the gym, and soon I will be more confident to work on my own. Glad to have you.",
        'And I feel like I finally found the right person to train me.',
      ],
      fullSourceText: [
        "I really loved this week's session. You have really boosted my confidence to do the right things at the gym, and soon I will be more confident to work on my own. Glad to have you.",
        'And I feel like I finally found the right person to train me.',
      ],
      shortened: false,
      editorialNote: 'Verbatim client message formatted into its original two paragraphs.',
      attribution: '1:1 Coaching Client',
      context: 'Anonymous · Client Message',
    },
    supporting: [
      {
        id: 'strength-and-programming',
        theme: 'Strength & Programming',
        messages: [
          "Hey bro, new program is unreal. Love how strong I'm getting in my chest training too. Thanks again for everything.",
        ],
        fullSourceText: [
          "Hey bro, new program is unreal. Love how strong I'm getting in my chest training too. Thanks again for everything",
        ],
        shortened: false,
        editorialNote: 'Added final period for readability; exact client wording preserved.',
        attribution: '1:1 Coaching Client',
        context: 'Anonymous',
      },
      {
        id: 'motivation-and-accountability',
        theme: 'Motivation & Accountability',
        messages: [
          'Yeah thanks for today. I need you for this kind of push.',
          'Would say one of the best PTs I have.',
          'Should advertise yourself as well for people who is busy and lack motivation who need help with gym.',
          'Def pushed my motivation tbh.',
        ],
        fullSourceText: [
          'Yeah thanks for today. I need you for this kind of push',
          'Would say one of the best PTs I have',
          'No joke',
          '10/10 yelp review lol',
          'Should advertise yourself as well for people who is busy and lack motivation who need help with gym',
          'Def pushed my motivation tbh',
        ],
        shortened: true,
        editorialNote:
          'Selected 4 clear excerpts from consecutive client messages; omitted casual joke ("10/10 yelp review lol"), filler ("No joke"), and unclear phrase ("Pt is worth is so far"). Added terminal periods for readability.',
        attribution: '1:1 Coaching Client',
        context: 'Anonymous · Direct Messages',
      },
      {
        id: 'coaching-experience',
        theme: 'Coaching Experience',
        messages: [
          "Also mate the push workout is unreal, had so much fun in there yesterday. Just wanted to give you another reminder on how far you've come with these programs and everything you're doing for your career. I'm really proud of you mate.",
        ],
        fullSourceText: [
          "Also mate the push workout is unreal had so much fun in there yesterday. Just wanted to give you another reminder on how far you've come with these programs and everything you're doing for your career. I'm really proud of you mate",
        ],
        shortened: false,
        editorialNote:
          'Added one comma and final period for readability; exact client wording preserved.',
        attribution: '1:1 Coaching Client',
        context: 'Anonymous',
      },
    ],
  },

  // Coaching Benefits / Why Work With Joel Section (#benefits)
  // PROVISIONAL PORTFOLIO-DEMO COPY: Focuses on practical 1:1 coaching value without
  // fabricating unverified service deliverables, check-in frequencies, or guarantees.
  benefits: {
    eyebrow: 'Why Work With Joel',
    heading: 'Training With Direction Beats Guessing Alone',
    items: [
      {
        id: 'tailored-to-your-goals',
        title: 'Tailored To Your Goals',
        description:
          'Your training and nutrition are built around your body, schedule, and starting point — not a recycled template made for someone else.',
        tone: 'dark',
      },
      {
        id: 'clear-weekly-direction',
        title: 'Clear Weekly Direction',
        description:
          'Walk into every session knowing what to train and why it matters, without second-guessing your split, exercises, or priorities.',
        tone: 'warm',
      },
      {
        id: 'real-accountability',
        title: 'Real Accountability',
        description:
          'When work gets busy or motivation drops, having a coach in your corner helps you stay consistent instead of starting over.',
        tone: 'warm',
      },
      {
        id: 'coaching-that-evolves-with-you',
        title: 'Coaching That Evolves With You',
        description:
          'As your strength improves and your routine shifts, your plan adapts with practical adjustments so you keep progressing long term.',
        tone: 'dark',
      },
    ],
  },

  // Agency Attribution (Coach Rise)
  agency: {
    name: 'Coach Rise',
    creditPrefix: 'Designed & Developed by',
    tagline: 'Web design studio for fitness & wellness coaches',
    url: '',
    showFooterCredit: true,
  },

  // Contact Details (centralized single source of truth; never reuse template developer data)
  // STATUS: Email, WhatsApp, and city-level Location are TEMPORARY DEMO PLACEHOLDERS
  // awaiting Joel Vassos's confirmation. Do not wire mailto:/WhatsApp links until verified.
  // Instagram (`siteConfig.social`) is the only verified functional external contact link.
  contact: {
    email: 'test@gmail.com',
    whatsapp: '+61 400 000 000',
    location: 'Sydney, Australia',
    isPlaceholderDemo: true,
    demoDisclosure: 'Demo contact details — awaiting confirmation',
    panelHeading: 'Get In Touch',
    panelDescription:
      'Have a question before applying? Find the best way to get in touch below.',
    mapUrl: '',
    responseTime: '',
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

  // Primary Navigation (reconciled for Joel Vassos's single-page website; updated in Phase 11)
  // Shows only live implemented destinations plus the preserved Contact CTA (`/#contact`, active in Phase 12).
  // `Insights` remains absent from Header navigation (underlying MDX infrastructure retained).
  navigation: {
    primary: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/#about' },
      { label: 'Testimonials', href: '/#testimonials' },
      { label: 'Programs', href: '/#programs' },
      { label: 'Benefits', href: '/#benefits' },
      { label: 'How It Works', href: '/#process' },
      { label: 'Results', href: '/#results' },
      { label: 'FAQs', href: '/#faq' },
      { label: 'Contact', href: '/#contact' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/legal/privacy-policy' },
      { label: 'Terms of Service', href: '/legal/terms-of-service' },
    ],
  },

  // Footer Content & Navigation (reusable template slot — swap per fitness-coach client)
  // Uses only verified existing single-page anchor destinations; legal links remain omitted
  // until /legal/privacy-policy and /legal/terms-of-service are implemented.
  footer: {
    description:
      '1:1 online coaching designed to help you build muscle, lose fat, and get stronger through structured training programming and practical nutrition guidance.',
    navigationHeading: 'Navigation',
    socialHeading: 'Follow',
    backToTopLabel: 'Back to top',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/#about' },
      { label: 'Testimonials', href: '/#testimonials' },
      { label: 'Programs', href: '/#programs' },
      { label: 'Benefits', href: '/#benefits' },
      { label: 'How It Works', href: '/#process' },
      { label: 'Results', href: '/#results' },
      { label: 'Contact', href: '/#contact' },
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
