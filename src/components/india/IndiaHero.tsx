'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { INDIA_HUBS, IndiaMedicalHub } from '@/data/india-medical-hubs';
import {
  Compass,
  Building,
  ShieldCheck,
  FileText,
  AlertTriangle,
  ArrowRight,
  MapPin,
  Filter,
  PhoneCall,
  Sparkles,
  Layers,
  Scale,
} from 'lucide-react';
import FrostedCard from '@/components/ui/FrostedCard';
import RubberSegment from '@/components/ui/RubberSegment';
import { useTheme } from '@/components/theme/ThemeContext';

// Dynamically import Three.js map to avoid SSR issues
const IndiaMap3D = dynamic(() => import('@/components/three/IndiaMap3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[540px] sm:h-[600px] flex flex-col items-center justify-center animate-pulse">
      <Compass className="w-10 h-10 text-primary animate-spin" />
      <span className="text-xs font-mono text-slate-500 mt-3 uppercase tracking-wider">
        Initializing 3D India Topographic Radar…
      </span>
    </div>
  ),
});

interface IndiaHeroProps {
  onFilterState?: (stateName: string) => void;
  onOpenConsultation?: () => void;
}

export default function IndiaHero({ onFilterState, onOpenConsultation }: IndiaHeroProps) {
  const { theme } = useTheme();
  const [activeHubId, setActiveHubId] = useState<string>('karnataka');
  const activeHub = INDIA_HUBS.find((h) => h.id === activeHubId) || INDIA_HUBS[0];

  const handleSelectHub = (hubId: string) => {
    setActiveHubId(hubId);
  };

  const handleScrollToExplorer = () => {
    if (onFilterState) {
      onFilterState(activeHub.name);
    }
    const explorerEl = document.getElementById('india-colleges-explorer');
    if (explorerEl) {
      explorerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConsultation = () => {
    if (onOpenConsultation) {
      onOpenConsultation();
    } else if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('mmg-open-consultation'));
    }
  };

  return (
    <section className="relative overflow-hidden bg-transparent text-navy dark:text-white pt-12 pb-20 sm:pt-20 sm:pb-32 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ASYMMETRICAL EDITORIAL HEADER (Tempo Reference Style - Spacious) */}
        <div className="max-w-6xl mx-auto mb-16 sm:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.06] [text-shadow:_0_0_24px_rgba(255,255,255,0.9)] dark:[text-shadow:_0_0_24px_rgba(6,9,19,0.9)]">
                Navigate MBBS in India with{' '}
                <span className="relative inline-flex items-center px-2.5 sm:px-4 py-0.5 sm:py-1 mx-1 rounded-md sm:rounded-lg border-[2px] border-[#D97706] dark:border-[#FBBF24] bg-amber-100/90 dark:bg-[#FBBF24]/15 text-slate-950 dark:text-white shadow-[0_4px_16px_rgba(217,119,6,0.22),_0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_0_26px_rgba(251,191,36,0.32)]">
                  State-Level Certainty
                </span>
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 font-medium leading-relaxed [text-shadow:_0_0_16px_rgba(255,255,255,0.9)] dark:[text-shadow:_0_0_16px_rgba(6,9,19,0.9)]">
                De-mystify 85% State Quota cutoffs, MCC 15% All India Quota, state fee regulatory committee notifications, and mandatory rural service bonds across India&apos;s medical epicenters.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={handleConsultation}
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-sm py-3.5 px-7 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:scale-95"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>1:1 State Strategy</span>
                </button>
                <button
                  type="button"
                  onClick={handleScrollToExplorer}
                  className="inline-flex items-center gap-2 rounded-full backdrop-blur-2xl bg-white/80 dark:bg-slate-800/80 text-navy dark:text-white font-semibold text-sm py-3.5 px-6 border border-white/80 dark:border-white/10 hover:bg-white dark:hover:bg-slate-700 transition-all shadow-sm active:scale-95"
                >
                  <Layers className="w-4 h-4 text-primary" />
                  <span>Explore State Colleges</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tactile State Corridors Switcher RubberSegment Ribbon */}
        <div className="max-w-5xl mx-auto mb-12 flex justify-center">
          <div className="overflow-x-auto max-w-full py-1">
            <RubberSegment
              items={INDIA_HUBS.map((hub) => ({
                value: hub.id,
                label: (
                  <span className="flex items-center gap-1.5">
                    <span>{hub.name}</span>
                    <span className="text-[10px] opacity-75 font-normal">({hub.stateCode})</span>
                  </span>
                ),
              }))}
              value={activeHubId}
              onChange={(val) => handleSelectHub(val)}
              size="md"
              radius={9999}
              inset={3}
              equalSlots={false}
              stretch={80}
              squash={3}
              glide={65}
              draggable
              trackColor={theme === 'dark' ? 'rgba(15, 23, 42, 0.8)' : 'rgba(241, 245, 249, 0.9)'}
              thumbColor="#2563EB"
              textColor={theme === 'dark' ? '#94a3b8' : '#64748b'}
              activeTextColor="#ffffff"
              className="shadow-inner border border-slate-200/80 dark:border-white/10 font-mono text-xs sm:text-sm font-semibold"
              aria-label="Select State Medical Corridor"
            />
          </div>
        </div>

        {/* 2-Column Flipped Layout: Dossier on the LEFT, Unboxed Free 3D Map on the RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Left Column: Institutional Regulatory Dossier (FrostedCard Elevated) */}
          <FrostedCard variant="elevated" className="lg:col-span-5 p-7 sm:p-9 space-y-6">
            {/* Header: State Name & Capacity Telemetry */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold font-mono tracking-wider uppercase text-primary">
                  <MapPin className="w-3.5 h-3.5" />
                  STATE REGULATORY DOSSIER
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-primary/10 text-primary border border-primary/20">
                  {activeHub.totalSeats.toLocaleString('en-IN')} MBBS Seats
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy dark:text-white tracking-tight">
                {activeHub.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeHub.description}
              </p>
            </div>

            {/* 3-Point Fast Metrics Cards */}
            <div className="grid grid-cols-3 gap-2.5 py-1">
              <div className="rounded-xl bg-slate-100/80 dark:bg-slate-800/60 p-3 border border-slate-200/60 dark:border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Colleges</span>
                <span className="text-base font-extrabold text-navy dark:text-white">
                  {activeHub.totalColleges}+
                </span>
              </div>
              <div className="rounded-xl bg-slate-100/80 dark:bg-slate-800/60 p-3 border border-slate-200/60 dark:border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Quota</span>
                <span className="text-xs font-extrabold text-primary block mt-0.5">
                  85% State
                </span>
              </div>
              <div className="rounded-xl bg-slate-100/80 dark:bg-slate-800/60 p-3 border border-slate-200/60 dark:border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Bond</span>
                <span className="text-xs font-extrabold text-amber-600 dark:text-amber-400 block mt-0.5">
                  {activeHub.serviceBondYears.split(' ')[0]} Yr
                </span>
              </div>
            </div>

            {/* VISUAL COMPONENT: Quota Fee Spectrum Meter */}
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-white/5 p-4 space-y-3">
              <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200 uppercase font-mono tracking-wider flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-primary" />
                  Audited Tuition Fee Spectrum
                </span>
                <span className="text-[10px] text-emerald-600 font-mono font-bold">FRC GAZETTED</span>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between items-center py-1 border-b border-slate-200/60 dark:border-white/5">
                  <span className="text-slate-500 dark:text-slate-400">Govt Medical Seats:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {activeHub.govtFeeAnnual}
                  </span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-200/60 dark:border-white/5">
                  <span className="text-slate-500 dark:text-slate-400">Private State Quota:</span>
                  <span className="font-bold text-navy dark:text-slate-100">
                    {activeHub.pvtFeeAnnual}
                  </span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-slate-500 dark:text-slate-400">Deemed Universities:</span>
                  <span className="font-bold text-amber-600 dark:text-amber-400">
                    {activeHub.deemedFeeAnnual}
                  </span>
                </div>
              </div>
            </div>

            {/* Mandatory Service Bond Clause */}
            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-3.5 space-y-1 text-xs">
              <div className="flex items-center gap-1.5 text-amber-800 dark:text-amber-300 font-bold font-mono text-[11px] uppercase">
                <AlertTriangle className="w-3.5 h-3.5" />
                Service Bond & Penalty Audit
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-[11px]">
                <strong className="font-semibold">{activeHub.serviceBondYears}:</strong> Default penalty clause is{' '}
                <strong className="font-semibold text-amber-700 dark:text-amber-300">{activeHub.serviceBondPenalty}</strong>. Internship stipend: {activeHub.stipendDuringInternship}.
              </p>
            </div>

            {/* Action Buttons: Filter Colleges & Direct Consultation */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleScrollToExplorer}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-white font-bold text-xs py-3.5 px-5 shadow-md shadow-primary/20 hover:bg-primary-dark transition-all duration-150"
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Filter Colleges in {activeHub.name}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-auto" />
              </button>

              <button
                type="button"
                onClick={handleConsultation}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/80 dark:bg-slate-800/80 text-navy dark:text-white font-semibold text-xs py-3.5 px-5 hover:bg-white dark:hover:bg-slate-700 transition-all border border-slate-200/80 dark:border-white/10"
              >
                <PhoneCall className="w-3.5 h-3.5 text-primary" />
                <span>1:1 Strategy</span>
              </button>
            </div>
          </FrostedCard>

          {/* Right Column: Unboxed, Free-Floating 3D India Map Canvas */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            {/* Ambient specular highlight glow behind the 3D model */}
            <div className="absolute inset-0 bg-radial from-primary/15 via-transparent to-transparent blur-2xl pointer-events-none" />

            <div className="relative w-full">
              <IndiaMap3D activeHubId={activeHubId} onSelectHub={handleSelectHub} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
