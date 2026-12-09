/**
 * Testimonials, Ratings & Transformation Results Data Module.
 *
 * Integrity Rule:
 * Do NOT fabricate client names, quotes, credentials, or transformation claims.
 * Replace placeholders only with verified testimonials supplied by the coach.
 */

import { mediaAssets } from '@/config/media';

export const ratingSummary = {
  score: '[4.9]',
  outOf: '5',
  label: '[VERIFIED CLIENT RATING PLACEHOLDER]',
  verified: false,
};

export const featuredTestimonial = {
  quote:
    '[FEATURED CLIENT TESTIMONIAL PLACEHOLDER — Replace with a verified client quote and outcome.]',
  author: '[Client Name]',
  outcome: '[Verified Outcome]',
  verified: false,
};

export const transformationComparisons = [
  {
    id: 'transformation-01',
    image: mediaAssets.results.transformation01,
    caption: '[VERIFIED TRANSFORMATION CAPTION — Confirm details with coach]',
    programSlug: 'body-recomposition-program',
    verifiedClaim: false,
  },
  {
    id: 'transformation-02',
    image: mediaAssets.results.transformation02,
    caption: '[VERIFIED TRANSFORMATION CAPTION — Confirm details with coach]',
    programSlug: 'transformation-program',
    verifiedClaim: false,
  },
];
