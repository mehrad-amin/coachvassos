import Hero from '@/components/sections/Hero';
import HighlightsTicker from '@/components/sections/HighlightsTicker';

/**
 * Homepage (`/`) — Single-Page Website Architecture
 *
 * Phase 4: Homepage Hero section implemented.
 * Phase 5 (First Post-Hero Section): Full-bleed Coaching Highlights Ticker (`#social-proof`).
 * Remaining homepage sections will be added one standalone section at a time.
 */
export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <HighlightsTicker />
    </main>
  );
}
