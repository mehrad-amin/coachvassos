/**
 * Testimonials, Ratings & Transformation Results Data Module.
 *
 * Integrity Rule:
 * Do NOT fabricate client names, quotes, credentials, or transformation claims.
 * Active client feedback for Joel Vassos lives in `siteConfig.testimonials`
 * (`src/config/site.js`, sourced from Joel's Instagram Testimonials highlight,
 * kept strictly anonymous, publication permission provisional pending confirmation).
 */

import { transformations } from '@/data/results';
import { siteConfig } from '@/config/site';

export const clientTestimonials = siteConfig.testimonials;

export const ratingSummary = {
  score: null,
  outOf: null,
  label: null,
  verified: false,
};

export const transformationComparisons = transformations;
