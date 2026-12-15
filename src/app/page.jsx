import Hero from '@/components/sections/Hero';
import HighlightsTicker from '@/components/sections/HighlightsTicker';
import About from '@/components/sections/About';
import Testimonials from '@/components/sections/Testimonials';
import Programs from '@/components/sections/Programs';
import CoachingBenefits from '@/components/sections/CoachingBenefits';
import Process from '@/components/sections/Process';
import Results from '@/components/sections/Results';
import FAQ from '@/components/sections/FAQ';

/**
 * Homepage (`/`) — Single-Page Website Architecture
 *
 * Phase 4: Homepage Hero section implemented.
 * Phase 5: Full-bleed Coaching Highlights Ticker (`#social-proof`).
 * Phase 6: Personalized Joel Vassos About / Coach Bio section (`#about`).
 * Phase 7: Personalized Client Testimonials / Feedback section (`#testimonials`).
 * Phase 8: Personalized Programs & Coaching Packages section (`#programs`).
 * Phase 8 (Coaching Benefits): Why Work With Joel section (`#benefits`).
 * Phase 9: Four-Step Coaching Process / How It Works section (`#process`).
 * Phase 10: Results & Transformations section (`#results`).
 * Phase 11: Frequently Asked Questions section (`#faq`).
 * Remaining homepage sections (Contact, Footer) will be added one phase at a time.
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
      <Process />
      <Results />
      <FAQ />
    </main>
  );
}
