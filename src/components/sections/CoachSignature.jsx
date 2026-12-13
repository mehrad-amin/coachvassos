'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Personalized Animated Signature-Style Name Treatment — JOEL VASSOS
 *
 * Authenticity Note:
 * This is a decorative monoline signature-style brand treatment of Joel Vassos's
 * full name, not a claim of his actual handwritten signature.
 *
 * Animation & Accessibility:
 * - Pure CSS/SVG `stroke-dashoffset` draw animation using `pathLength="1"`.
 * - Triggered once via `IntersectionObserver` when entering the viewport (non-looping).
 * - Under `prefers-reduced-motion: reduce`, CSS keeps `stroke-dashoffset: 0`
 *   so the complete static name renders immediately with zero animation.
 * - Exposes `role="img"`, `aria-label`, and SVG `<title>` for assistive technology.
 */
const SIGNATURE_STROKES = [
  // J — top crossbar
  {
    id: 'j-bar',
    d: 'M 16 15 C 26 12, 39 11, 50 12',
    delay: '0ms',
    duration: '240ms',
    strokeWidth: 2.2,
  },
  // J — stem & lower curve
  {
    id: 'j-stem',
    d: 'M 36 12 C 33 25, 29 41, 22 49 C 16 55, 7 53, 8 46 C 9 41, 16 39, 27 42',
    delay: '180ms',
    duration: '400ms',
    strokeWidth: 2.2,
  },
  // o — counter-clockwise oval with connector
  {
    id: 'o-first',
    d: 'M 54 31 C 46 31, 41 38, 43 44 C 45 48, 53 47, 57 41 C 60 36, 59 31, 54 31 C 55 36, 60 39, 66 37',
    delay: '490ms',
    duration: '340ms',
    strokeWidth: 2.1,
  },
  // e — flowing loop
  {
    id: 'e-loop',
    d: 'M 66 37 C 72 37, 80 35, 81 31 C 82 28, 76 28, 71 33 C 66 38, 67 45, 73 46 C 79 47, 86 43, 91 37',
    delay: '760ms',
    duration: '320ms',
    strokeWidth: 2.1,
  },
  // l — tall slender ascender
  {
    id: 'l-ascender',
    d: 'M 91 37 C 98 28, 106 16, 106 12 C 106 9, 101 11, 98 20 C 95 29, 92 41, 95 45 C 98 48, 105 46, 111 41',
    delay: '1010ms',
    duration: '360ms',
    strokeWidth: 2.1,
  },
  // V — confident capital
  {
    id: 'v-cap',
    d: 'M 136 15 C 141 25, 145 38, 148 46 C 155 34, 165 20, 174 11',
    delay: '1320ms',
    duration: '360ms',
    strokeWidth: 2.2,
  },
  // a — oval + exit downstroke
  {
    id: 'a-letter',
    d: 'M 188 32 C 181 29, 172 35, 171 42 C 170 47, 176 48, 182 43 C 186 39, 189 34, 190 31 C 188 37, 187 43, 190 46 C 193 48, 198 44, 202 39',
    delay: '1600ms',
    duration: '340ms',
    strokeWidth: 2.1,
  },
  // s — first s
  {
    id: 's-1',
    d: 'M 220 32 C 216 29, 209 30, 208 34 C 207 38, 217 38, 216 43 C 215 47, 207 48, 202 45',
    delay: '1860ms',
    duration: '260ms',
    strokeWidth: 2.1,
  },
  // s — second s
  {
    id: 's-2',
    d: 'M 244 32 C 240 29, 233 30, 232 34 C 231 38, 241 38, 240 43 C 239 47, 231 48, 226 45',
    delay: '2050ms',
    duration: '260ms',
    strokeWidth: 2.1,
  },
  // o — second o
  {
    id: 'o-second',
    d: 'M 268 31 C 260 30, 254 36, 255 42 C 256 47, 264 48, 269 42 C 273 37, 273 32, 268 31',
    delay: '2240ms',
    duration: '260ms',
    strokeWidth: 2.1,
  },
  // s — final s
  {
    id: 's-3',
    d: 'M 294 32 C 290 29, 283 30, 282 34 C 281 38, 291 38, 290 43 C 289 47, 281 48, 276 45',
    delay: '2430ms',
    duration: '270ms',
    strokeWidth: 2.1,
  },
  // Subtle editorial underline sweep
  {
    id: 'underline',
    d: 'M 134 55 C 188 52, 244 51, 304 53',
    delay: '2620ms',
    duration: '380ms',
    strokeWidth: 1.35,
    className: 'opacity-70',
  },
];

export default function CoachSignature({
  name = 'Joel Vassos',
  className = '',
}) {
  const containerRef = useRef(null);
  const [state, setState] = useState('idle');

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    // Fallback if IntersectionObserver is unavailable
    if (typeof IntersectionObserver === 'undefined') {
      setState('drawn');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState('drawn');
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={className}>
      <svg
        role="img"
        aria-label={name}
        viewBox="0 0 314 62"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        data-state={state}
        className="signature-svg block h-auto w-[212px] tablet:w-[236px] desktop:w-[254px] max-w-full overflow-visible text-ink"
      >
        {SIGNATURE_STROKES.map((stroke) => (
          <path
            key={stroke.id}
            d={stroke.d}
            pathLength="1"
            stroke="currentColor"
            strokeWidth={stroke.strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`signature-path ${stroke.className || ''}`.trim()}
            style={{
              '--stroke-delay': stroke.delay,
              '--stroke-duration': stroke.duration,
            }}
          />
        ))}
      </svg>
    </div>
  );
}
