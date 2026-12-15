/**
 * Results & Transformations Data Module (`#results`).
 *
 * Source & Integrity Notes:
 * - All three entries are grounded strictly in Joel Vassos's supplied
 *   before-and-after transformation images and associated Instagram captions.
 * - Image 01 (Anonymous Client): 3-month transformation; identity intentionally
 *   withheld at the client's request. No weight or body-fat numbers invented.
 * - Image 02 (Joel Vassos): Coach's own personal controlled-growth transformation;
 *   clearly distinguished from client transformations. No unverified stats invented.
 * - Image 03 (Brad): Age 55, 119.7 kg to 99.9 kg (19.8 kg lost) over 8 months,
 *   with verbatim quotation from the supplied caption. No medical claims made.
 * - Final website publication permission for client imagery/captions awaits
 *   Joel Vassos's confirmation prior to public launch.
 */

import { mediaAssets } from '@/config/media';

export const resultsContent = {
  eyebrow: 'Real Progress',
  heading: 'Results That Speak for Themselves.',
  description:
    'Real training journeys. Consistent effort. Progress built over time.',
  publicationStatus: 'source-derived-awaiting-coach-publication-confirmation',
};

export const transformations = [
  {
    id: 'anonymous-client-transformation',
    indexLabel: '01',
    type: 'client',
    desktopLayout: 'text-left',
    label: 'Client Transformation',
    heading: 'Three Months. A Remarkable Transformation.',
    description:
      'A focused three-month coaching journey built on consistency, commitment and putting the plan into action. The result speaks through the transformation itself.',
    metrics: ['3 MONTHS'],
    quote: null,
    image: mediaAssets.results.transformation01,
    imageMaxWidthClass: 'max-w-[620px]',
  },
  {
    id: 'joel-vassos-personal-transformation',
    indexLabel: '02',
    type: 'coach',
    desktopLayout: 'image-left',
    label: "Coach's Own Transformation",
    heading: "The Coach's Own Journey.",
    description:
      "A controlled growth phase built around consistent training, quality feedback and clear communication. The result: Joel's best physique to date, with more muscle growth and strength still ahead.",
    metrics: [],
    quote: null,
    image: mediaAssets.results.transformation02,
    imageMaxWidthClass: 'max-w-[620px]',
  },
  {
    id: 'brad-transformation',
    indexLabel: '03',
    type: 'client',
    desktopLayout: 'text-left',
    label: 'Client Transformation',
    heading: '19.8 kg Lost in Eight Months.',
    description:
      'At 55, Brad began his coaching journey having never stepped inside a gym. Through structured guidance and a commitment to the process, he went from 119.7 kg to 99.9 kg over eight months.',
    metrics: ['55 YEARS OLD', '19.8 KG LOST', '8 MONTHS'],
    quote: {
      text: 'It was so simple and not once did I feel out of my comfort zone.',
      attribution: '— Brad',
    },
    image: mediaAssets.results.transformation03,
    imageMaxWidthClass: 'max-w-[520px]',
  },
];
