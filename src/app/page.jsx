import Hero from '@/components/sections/Hero';
import HighlightsTicker from '@/components/sections/HighlightsTicker';
import About from '@/components/sections/About';
import Testimonials from '@/components/sections/Testimonials';
import Programs from '@/components/sections/Programs';
import CoachingBenefits from '@/components/sections/CoachingBenefits';

/**
 * Homepage (`/`) — Single-Page Website Architecture
 *
 * Phase 4: Homepage Hero section implemented.
 * Phase 5: Full-bleed Coaching Highlights Ticker (`#social-proof`).
 * Phase 6: Personalized Joel Vassos About / Coach Bio section (`#about`).
 * Phase 7: Personalized Client Testimonials / Feedback section (`#testimonials`).
 * Phase 8: Personalized Programs & Coaching Packages section (`#programs`).
 * Phase 8 (Coaching Benefits): Why Work With Joel section (`#benefits`).
 * Remaining homepage sections will be added one standalone section at a time.
 */
export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <HighlightsTicker />
      <About />
      <Testimonials />
      <Programs />
      <CoachingBenefits />
    </main>
  );
}
