import BrandHero from '@/components/home/BrandHero';
import VisualCampusExplorer from '@/components/home/VisualCampusExplorer';
import TrustTelemetryConsole from '@/components/home/TrustTelemetryConsole';
import BrandDnaBento from '@/components/home/BrandDnaBento';
import PathwayCompass from '@/components/home/PathwayCompass';
import TransparencyLedger from '@/components/home/TransparencyLedger';
import InterconnectedJourney from '@/components/home/InterconnectedJourney';
import FAQSection from '@/components/home/FAQSection';

export default function HomePage() {
  return (
    <div className="space-y-0 bg-ground">
      {/* 1. Brand Master Hero with 3D Models & Dual Gateway Simulators */}
      <BrandHero />

      {/* 2. Visual Campus & Clinical Infrastructure Gallery (Rich Photography & Inspect Drawer) */}
      <VisualCampusExplorer />

      {/* 3. Institutional Trust & VIP Advisory Telemetry (Divi Radial Dial & Doctor Chat) */}
      <TrustTelemetryConsole />

      {/* 4. Four-Color Brand DNA Bento with Fee Invoices & Bed Meters (Solar Gold, Teal, Sapphire, Magenta) */}
      <BrandDnaBento />

      {/* 5. Real-Time NEET Score & Budget Compass (Visual College Chance Cards) */}
      <PathwayCompass />

      {/* 6. The Statutory Transparency Ledger (Visual Mythbuster Cards) */}
      <TransparencyLedger />

      {/* 7. The Four-Stage Advisory Protocol with Flowing Pipeline & Telemetry */}
      <InterconnectedJourney />

      {/* 8. Regulatory FAQ Section */}
      <FAQSection />
    </div>
  );
}
