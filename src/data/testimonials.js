/**
 * Testimonials, Ratings & Transformation Results Data Module.
 *
 * Integrity Rule:
 * Do NOT fabricate client names, quotes, credentials, or transformation claims.
 * Active client feedback for Joel Vassos lives in `siteConfig.testimonials`
 * (`src/config/site.js`, sourced from Joel's Instagram Testimonials highlight,
 * kept strictly anonymous, publication permission provisional pending confirmation).
 */

import { mediaAssets } from '@/config/media';
import { siteConfig } from '@/config/site';

export const clientTestimonials = siteConfig.testimonials;

export const ratingSummary = {
  score: null,
  outOf: null,
  label: null,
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
