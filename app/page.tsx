/* ==========================================================================
   Home Page — SyncFlow Landing Page
   
   The main entry point that assembles all landing page sections in order:
   1. Navbar (sticky top navigation with dark mode toggle)
   2. Hero (headline, subheadline, CTAs)
   3. Product Showcase (mock dashboard built with CSS)
   4. Social Proof (honest, transparent metrics)
   5. Footer (copyright, links)
   6. Konami Easter Egg (invisible keyboard listener)
   
   This is the only page in the app. All sections are imported as
   separate components for clean modularity.
   ========================================================================== */

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductShowcase from "@/components/ProductShowcase";
import SocialProof from "@/components/SocialProof";
import Footer from "@/components/Footer";
import KonamiEasterEgg from "@/components/KonamiEasterEgg";

export default function Home() {
  return (
    <>
      {/* Sticky navigation bar with logo and dark mode toggle */}
      <Navbar />

      {/* Main content area — grows to fill available space (flex-1) */}
      <main className="flex-1">
        {/* Above the fold: headline, value prop, and CTAs */}
        <Hero />

        {/* Interactive product preview built entirely with CSS */}
        <ProductShowcase />

        {/* Honest social proof — no fake testimonials */}
        <SocialProof />
      </main>

      {/* Site footer with copyright and links */}
      <Footer />

      {/* Silent Konami Code listener — renders nothing visible */}
      <KonamiEasterEgg />
    </>
  );
}
