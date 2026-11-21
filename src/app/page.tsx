'use client';

import React, { useState } from 'react';
import Hero from '@/components/home/Hero';
import StatsStrip from '@/components/home/StatsStrip';
import TwoJourneys from '@/components/home/TwoJourneys';
import TrustSection from '@/components/home/TrustSection';
import FourStepJourney from '@/components/home/FourStepJourney';
import PreNeetSignup from '@/components/home/PreNeetSignup';
import TalkToMMGModal from '@/components/layout/TalkToMMGModal';

export default function HomePage() {
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);

  return (
    <div className="space-y-0 bg-ground">
      {/* Immersive 3D Hero with Zoom-on-Scroll Earth Model & Country Highlight Matrix */}
      <Hero onOpenConsultation={() => setConsultationModalOpen(true)} />

      {/* Stats Strip using ONLY client's real numbers */}
      <StatsStrip />

      {/* Two Journeys: India vs Abroad Cards with direct 3D Globe pivot controls */}
      <TwoJourneys />

      {/* Data Integrity & Trust Section ("Every figure has a source and a date") */}
      <TrustSection />

      {/* The Four-Step MMG Framework */}
      <FourStepJourney />

      {/* Pre-NEET Sign-up Band (No score or rank required) */}
      <PreNeetSignup />

      {/* Direct Consultation Launcher */}
      <TalkToMMGModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
      />
    </div>
  );
}
