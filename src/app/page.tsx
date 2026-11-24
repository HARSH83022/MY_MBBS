import Hero from '@/components/home/Hero';
import StatsStrip from '@/components/home/StatsStrip';
import TrustSection from '@/components/home/TrustSection';
import FourStepJourney from '@/components/home/FourStepJourney';
import FeatureDirectory from '@/components/home/FeatureDirectory';
import FAQSection from '@/components/home/FAQSection';
import GuidanceStories from '@/components/home/GuidanceStories';

export default function HomePage() {
  return (
    <div className="space-y-0 bg-ground">
      {/* Immersive 3D Hero with Zoom-on-Scroll Earth Model & Country Highlight Matrix */}
      <Hero />

      {/* Stats Strip using ONLY client's real numbers */}
      <StatsStrip />

      {/* Existing discovery, comparison, fee and notice destinations */}
      <FeatureDirectory />

      {/* Data Integrity & Trust Section ("Every figure has a source and a date") */}
      <TrustSection />

      {/* The Four-Step MMG Framework */}
      <FourStepJourney />

      {/* Guidance experience and accountability principles */}
      <GuidanceStories />

      {/* Compact informational FAQ */}
      <FAQSection />
    </div>
  );
}
