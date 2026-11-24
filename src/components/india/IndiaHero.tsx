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
} from 'lucide-react';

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
    <section className="relative overflow-hidden bg-[linear-gradient(155deg,#FFFFFF_0%,#F3F7FF_50%,#EBF8F7_100%)] dark:bg-[linear-gradient(155deg,#070B15_0%,#0D1629_60%,#070B15_100%)] pt-8 pb-14 sm:pt-12 sm:pb-16 transition-colors duration-300">
      {/* Background specular ambient glow orbs */}
      <div className="absolute -left-20 top-16 h-80 w-80 rounded-full bg-[#16A6B2]/10 blur-3xl pointer-events-none" />
      <div className="absolute -right-20 top-0 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl pointer-events-none" />
      <div className="absolute left-1/3 bottom-0 h-72 w-72 rounded-full bg-[#8E168A]/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Editorial Eyebrow & Hero Title */}
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-navy dark:text-blue-100 border border-slate-200/80 dark:border-white/10 shadow-soft-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary" />
            <span className="font-mono text-primary font-bold">STATE QUOTA & AIQ RADAR</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span>NMC & Fee Regulatory Orders (2025–26)</span>
          </div>

          <h1 className="serif-display text-hero font-normal tracking-tight text-navy dark:text-white">
            Navigate MBBS in India{' '}
            <span className="block mt-1 sm:mt-2">
              with state-level{' '}
              <span className="relative inline-block serif-italic text-primary font-normal">
                certainty.
                <svg
                  className="absolute -bottom-2.5 left-0 w-full h-3.5 text-primary overflow-visible"
                  viewBox="0 0 160 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 13C35 4 105 3 157 11C115 15 52 14 12 14.5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    className="path-draw"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="text-base sm:text-lg text-navy-muted dark:text-blue-100/80 max-w-2xl mx-auto leading-relaxed">
            De-mystify 85% State Quota cutoffs, MCC 15% All India Quota, state fee regulatory committee notifications, and mandatory rural service bonds across India&apos;s medical epicenters.
          </p>

          {/* Interactive State Corridors Switcher Ribbon */}
          <div className="pt-2">
            <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
              {INDIA_HUBS.map((hub) => {
                const isActive = hub.id === activeHubId;
                return (
                  <button
                    key={hub.id}
                    onClick={() => handleSelectHub(hub.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-primary text-white shadow-md shadow-primary/25 scale-105 border border-primary'
                        : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 border border-slate-200/80 dark:border-white/10 hover:border-primary/40'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-white animate-pulse' : 'bg-primary'
                      }`}
                    />
                    <span>{hub.name}</span>
                    <span className="text-[10px] opacity-75 font-mono">({hub.stateCode})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2-Column Flipped Layout: Dossier on the LEFT, Unboxed Free 3D Map on the RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-7xl mx-auto">
          {/* Left Column: Institutional Regulatory Dossier */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-slate-200/90 dark:border-white/10 shadow-2xl p-6 sm:p-7 space-y-5">
            {/* Header: State Name & Capacity Telemetry */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold font-mono tracking-wider uppercase text-primary">
                  <MapPin className="w-3.5 h-3.5" />
                  STATE REGULATORY DOSSIER
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-primary/10 text-primary border border-primary/20">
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
              <div className="rounded-xl bg-slate-100/80 dark:bg-slate-800/60 p-2.5 border border-slate-200/60 dark:border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Colleges</span>
                <span className="text-base font-extrabold text-navy dark:text-white">
                  {activeHub.totalColleges}+
                </span>
              </div>
              <div className="rounded-xl bg-slate-100/80 dark:bg-slate-800/60 p-2.5 border border-slate-200/60 dark:border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Quota</span>
                <span className="text-xs font-extrabold text-primary block mt-0.5">
                  85% State
                </span>
              </div>
              <div className="rounded-xl bg-slate-100/80 dark:bg-slate-800/60 p-2.5 border border-slate-200/60 dark:border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Bond</span>
                <span className="text-xs font-extrabold text-amber-600 dark:text-amber-400 block mt-0.5">
                  {activeHub.serviceBondYears.split(' ')[0]} Yr
                </span>
              </div>
            </div>

            {/* Fee Regulatory Committee Benchmarks */}
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-white/5 p-3.5 space-y-2">
              <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200 uppercase font-mono tracking-wider flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-primary" />
                Audited Tuition Fee Spectrum
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center py-1 border-b border-slate-200/60 dark:border-white/5">
                  <span className="text-slate-500 dark:text-slate-400">Govt Medical Seats:</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400 font-mono">
                    {activeHub.govtFeeAnnual}
                  </span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-200/60 dark:border-white/5">
                  <span className="text-slate-500 dark:text-slate-400">Private State Quota:</span>
                  <span className="font-semibold text-navy dark:text-slate-200 font-mono">
                    {activeHub.pvtFeeAnnual}
                  </span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-slate-500 dark:text-slate-400">Deemed Universities:</span>
                  <span className="font-semibold text-navy dark:text-slate-200 font-mono">
                    {activeHub.deemedFeeAnnual}
                  </span>
                </div>
              </div>
            </div>

            {/* Mandatory Service Bond Clause */}
            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-3 space-y-1 text-xs">
              <div className="flex items-center gap-1.5 text-amber-800 dark:text-amber-300 font-bold font-mono text-[11px] uppercase">
                <AlertTriangle className="w-3.5 h-3.5" />
                Service Bond & Penalty Audit
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-[11px]">
                <strong className="font-semibold">{activeHub.serviceBondYears}:</strong> Default penalty clause is{' '}
                <strong className="font-semibold text-amber-700 dark:text-amber-300">{activeHub.serviceBondPenalty}</strong>. Internship stipend: {activeHub.stipendDuringInternship}.
              </p>
            </div>

            {/* Key Strategic Counseling Insights */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase font-mono tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                Admissions Authority & Domicile Rules
              </div>
              <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                {activeHub.strategicInsights.map((insight, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 leading-snug">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons: Filter Colleges & Direct Consultation */}
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleScrollToExplorer}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-white font-semibold text-xs py-3 px-4 shadow-md shadow-primary/20 hover:bg-primary-dark transition-colors duration-150"
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Filter Colleges in {activeHub.name}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-auto" />
              </button>

              <button
                type="button"
                onClick={handleConsultation}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-navy dark:text-white font-semibold text-xs py-3 px-4 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-150 border border-slate-200/80 dark:border-white/10"
              >
                <PhoneCall className="w-3.5 h-3.5 text-primary" />
                <span>1:1 State Strategy</span>
              </button>
            </div>
          </div>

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
