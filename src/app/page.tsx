'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useTheme } from '@/components/theme/ThemeContext';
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
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Sync with ThemeContext and document class
    const checkDark = () => {
      const hasDarkClass = document.documentElement.classList.contains('dark');
      setIsDark(theme === 'dark' || hasDarkClass);
    };
    checkDark();

    // Observe documentElement class attribute changes for instantaneous theme response
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [theme]);

  // Exact settings from the control panel screenshot:
  // - Dither Mode: Bayer
  // - Pixel Size: 2
  // - Colors: 4
  // - Scale: 1
  // - Wave Speed: 0.05
  // - Wave Frequency: 3
  // - Wave Amplitude: 0.3
  // - Contrast: 1
  // - Brightness: 0
  const ditherSettings = {
    ditherMode: 'bayer' as const,
    pixelSize: 2,
    colorNum: 4,
    scale: 1,
    waveSpeed: 0.05,
    waveFrequency: 3,
    waveAmplitude: 0.3,
    contrast: 1,
    brightness: 0,
    enableMouseInteraction: false,
    clickRipple: false,
    mouseRadius: 0,
    mouseStrength: 0,
    trail: 0,
    intro: false,
  };

  // High-Vibrancy Brand Color Palettes calibrated for high visual impact ("WOW effect"):
  // Dark mode: Deep midnight base (#060913) -> rich sapphire (#0C1B38) -> ocean teal (#144E75) -> electric cyan crest (#22D3EE)
  // Light mode: Clean porcelain (#F8FAFD) -> arctic sky (#C7E4F9) -> vivid turquoise (#5ED2DF) -> medical teal crest (#1BA9B5)
  // (All light mode palette values stay in the 65%-98% luminance range so navy text has massive 8:1+ contrast)
  const currentPalette = isDark
    ? ['#060913', '#0C1B38', '#144E75', '#22D3EE']
    : ['#F8FAFD', '#C7E4F9', '#5ED2DF', '#1BA9B5'];

  const backgroundColor = isDark ? '#060913' : '#F8FAFD';
  const waveColor = isDark ? '#22D3EE' : '#1BA9B5';

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden selection:bg-[#1BA9B5]/30 transition-colors duration-300 ${
        isDark ? 'bg-[#060913] text-white' : 'bg-[#F8FAFD] text-navy'
      }`}
    >
      {/* Interactive WebGL2 Dither Master Background - Full Screen WOW Effect */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <Dither
          key={isDark ? 'dither-dark' : 'dither-light'}
          {...ditherSettings}
          waveColor={waveColor}
          backgroundColor={backgroundColor}
          palette={currentPalette}
          className="w-full h-full opacity-90 dark:opacity-95 transition-opacity duration-500"
        />

        {/* Soft edge ambient vignettes (leaves main center clear and radiant) */}
        <div
          className={`absolute inset-0 bg-gradient-to-b pointer-events-none transition-colors duration-500 ${
            isDark
              ? 'from-[#060913]/25 via-transparent to-[#060913]/60'
              : 'from-[#F8FAFD]/20 via-transparent to-[#F8FAFD]/40'
          }`}
        />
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
