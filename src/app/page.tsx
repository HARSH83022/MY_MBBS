'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import BrandHero from '@/components/home/BrandHero';
import VisualCampusExplorer from '@/components/home/VisualCampusExplorer';
import TrustTelemetryConsole from '@/components/home/TrustTelemetryConsole';
import BrandDnaBento from '@/components/home/BrandDnaBento';
import PathwayCompass from '@/components/home/PathwayCompass';
import TransparencyLedger from '@/components/home/TransparencyLedger';
import InterconnectedJourney from '@/components/home/InterconnectedJourney';
import FAQSection from '@/components/home/FAQSection';

// Dynamically import Dither with ssr: false since WebGL requires browser window/canvas
const Dither = dynamic(() => import('@/components/ui/Dither'), { ssr: false });

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#060913] text-navy dark:text-white overflow-x-hidden selection:bg-[#1BA9B5]/30">
      {/* Interactive WebGL2 Dither Master Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <Dither
          waveColor="#1BA9B5"
          backgroundColor="#060913"
          palette={['#060913', '#0C162D', '#162D50', '#1BA9B5']}
          ditherMode="bayer"
          colorNum={4}
          pixelSize={2}
          waveSpeed={0.025}
          waveFrequency={2.2}
          waveAmplitude={0.28}
          scale={1.2}
          contrast={0.92}
          brightness={-0.05}
          enableMouseInteraction={false}
          clickRipple={false}
          mouseRadius={0}
          mouseStrength={0}
          trail={0}
          intro={true}
          className="w-full h-full opacity-45 dark:opacity-55"
        />

        {/* Cinematic ambient depth gradient vignettes for flawless contrast & readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060913]/30 via-transparent to-[#060913]/85 pointer-events-none" />
        <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_0%,#060913_95%)] pointer-events-none opacity-50" />
      </div>

      {/* High-Craft Elevated Content Layers */}
      <div className="relative z-10 space-y-0">
        {/* 1. Brand Master Hero with Topographic Corridor Simulators */}
        <BrandHero />

        {/* 2. Visual Campus & Clinical Infrastructure Gallery */}
        <VisualCampusExplorer />

        {/* 3. Institutional Trust & VIP Advisory Telemetry */}
        <TrustTelemetryConsole />

        {/* 4. Four-Color Brand DNA Bento with Fee Invoices & Bed Meters */}
        <BrandDnaBento />

        {/* 5. Real-Time NEET Score & Budget Compass */}
        <PathwayCompass />

        {/* 6. The Statutory Transparency Ledger */}
        <TransparencyLedger />

        {/* 7. The Four-Stage Advisory Protocol with Flowing Pipeline */}
        <InterconnectedJourney />

        {/* 8. Regulatory FAQ Section */}
        <FAQSection />
      </div>
    </div>
  );
}
