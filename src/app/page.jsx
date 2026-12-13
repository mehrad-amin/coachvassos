import Hero from '@/components/sections/Hero';
import HighlightsTicker from '@/components/sections/HighlightsTicker';
import About from '@/components/sections/About';

/**
 * Homepage (`/`) — Single-Page Website Architecture
 *
 * Phase 4: Homepage Hero section implemented.
 * Phase 5: Full-bleed Coaching Highlights Ticker (`#social-proof`).
 * Phase 6: Personalized Joel Vassos About / Coach Bio section (`#about`).
 * Remaining homepage sections will be added one standalone section at a time.
 */
export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <HighlightsTicker />
      <About />
    </main>
  );
}
