'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Compass,
  Globe2,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Plane,
  Utensils,
  Clock,
  Activity,
  Layers,
  MapPin,
  Check,
} from 'lucide-react';
import MedicalGlobe3D, { DESTINATIONS } from '@/components/three/MedicalGlobe3D';
import { useTheme } from '@/components/theme/ThemeContext';
import FrostedCard from '@/components/ui/FrostedCard';
import RubberSegment from '@/components/ui/RubberSegment';

export default function AbroadHero({ onOpenConsultation }: { onOpenConsultation?: () => void }) {
  const [activeDestinationId, setActiveDestinationId] = useState<string>('kazakhstan');
  const [scrollY, setScrollY] = useState(0);
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleConsultation = () => {
    if (onOpenConsultation) {
      onOpenConsultation();
    } else if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('mmg-open-consultation'));
    }
  };

  const abroadHubs = [
    { id: 'kazakhstan', name: 'Kazakhstan', flight: '3h 15m Direct', code: 'ALA', tuition: '$4,200/yr', beds: '2,400+ Beds' },
    { id: 'russia', name: 'Russia', flight: '6h Direct', code: 'SVO', tuition: '$4,500/yr', beds: '2,800+ Beds' },
    { id: 'georgia', name: 'Georgia', flight: '6h 30m Transit', code: 'TBS', tuition: '$5,000/yr', beds: '850+ Beds' },
    { id: 'uzbekistan', name: 'Uzbekistan', flight: '3h Direct', code: 'TAS', tuition: '$3,800/yr', beds: '1,100+ Beds' },
  ];

  return (
    <section className="relative overflow-hidden bg-transparent text-navy dark:text-white pt-12 pb-20 sm:pt-20 sm:pb-32 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* ASYMMETRICAL EDITORIAL HEADER (Tempo Reference Style - Spacious) */}
        <div className="max-w-6xl mx-auto mb-16 sm:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.06] [text-shadow:_0_0_24px_rgba(255,255,255,0.9)] dark:[text-shadow:_0_0_24px_rgba(6,9,19,0.9)]">
                Global medical universities audited against{' '}
                <span className="relative inline-flex items-center px-2.5 sm:px-4 py-0.5 sm:py-1 mx-1 rounded-md sm:rounded-lg border-[2px] border-[#D97706] dark:border-[#FBBF24] bg-amber-100/90 dark:bg-[#FBBF24]/15 text-slate-950 dark:text-white shadow-[0_4px_16px_rgba(217,119,6,0.22),_0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_0_26px_rgba(251,191,36,0.32)]">
                  Statutory NMC Gazettes
                </span>
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 font-medium leading-relaxed [text-shadow:_0_0_16px_rgba(255,255,255,0.9)] dark:[text-shadow:_0_0_16px_rgba(6,9,19,0.9)]">
                Kazakhstan, Uzbekistan, Georgia, Russia, and Philippines. 54-month continuous English-medium training, on-campus Indian dining, and verifiable teaching hospital beds.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={handleConsultation}
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-sm py-3.5 px-7 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:scale-95"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Book 1:1 Abroad Strategy</span>
                </button>
                <a
                  href="#abroad-colleges-explorer"
                  className="inline-flex items-center gap-2 rounded-full backdrop-blur-2xl bg-white/80 dark:bg-slate-800/80 text-navy dark:text-white font-semibold text-sm py-3.5 px-6 border border-white/80 dark:border-white/10 hover:bg-white dark:hover:bg-slate-700 transition-all shadow-sm active:scale-95"
                >
                  <Layers className="w-4 h-4 text-primary" />
                  <span>Filter Universities</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Tactile Country Switcher RubberSegment Ribbon */}
        <div className="max-w-4xl mx-auto mb-10 flex justify-center">
          <div className="overflow-x-auto max-w-full py-1">
            <RubberSegment
              items={abroadHubs.map((hub) => ({
                value: hub.id,
                label: (
                  <span className="flex items-center gap-1.5">
                    <span>{hub.name}</span>
                    <span className="text-[10px] opacity-75 font-normal">({hub.flight})</span>
                  </span>
                ),
              }))}
              value={activeDestinationId}
              onChange={(val) => setActiveDestinationId(val)}
              size="md"
              radius={9999}
              inset={3}
              equalSlots={false}
              stretch={80}
              squash={3}
              glide={65}
              draggable
              trackColor={theme === 'dark' ? 'rgba(15, 23, 42, 0.8)' : 'rgba(241, 245, 249, 0.9)'}
              thumbColor="#0D9488"
              textColor={theme === 'dark' ? '#94a3b8' : '#64748b'}
              activeTextColor="#ffffff"
              className="shadow-inner border border-slate-200/80 dark:border-white/10 font-mono text-xs sm:text-sm font-semibold"
              aria-label="Select Abroad Hub"
            />
          </div>
        </div>

        {/* 3D Global Earth Centerpiece */}
        <div id="destination-globe" className="relative w-full z-10 mb-16 sm:mb-24">
          <MedicalGlobe3D
            activeDestinationId={activeDestinationId}
            onDestinationChange={(dest) => setActiveDestinationId(dest.id)}
            scrollY={scrollY}
            theme={theme}
          />
        </div>

        {/* ============================================================== */}
        {/* TACTILE ABROAD BENTO TELEMETRY (Tempo Style)                   */}
        {/* ============================================================== */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* CARD 1: 54-Month English NMC Gazette Dial (Tempo Watch Face) - Spans 6 cols */}
          <FrostedCard variant="tint-teal" className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="font-bold text-[#0D9488] dark:text-[#2DD4BF] uppercase tracking-wider">
                  NMC 2021 GAZETTE PROTOCOL
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold text-[10px] bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  LEGAL LICENSURE
                </span>
              </div>

              {/* Tempo Watch Dial */}
              <div className="flex items-center gap-6 py-2">
                <div className="relative h-28 w-28 shrink-0 flex items-center justify-center">
                  <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#1E293B" strokeWidth="8" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#0D9488"
                      strokeWidth="8"
                      strokeDasharray="251"
                      strokeDashoffset="45"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center text-center">
                    <span className="text-2xl font-extrabold font-mono text-navy dark:text-white tracking-tight">
                      54+12
                    </span>
                    <span className="text-[9px] font-mono uppercase text-[#0D9488] dark:text-[#2DD4BF] font-bold">
                      MONTHS
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-lg font-bold text-navy dark:text-white block">
                    Continuous Physical Coursework
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Zero online theory shortcuts. Full 54 months physical classroom lectures + 12 months clinical internship in English medium.
                  </p>
                </div>
              </div>

              {/* Compliance Badges */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
                <div className="bg-white/80 dark:bg-slate-900/90 p-2.5 rounded-xl border border-slate-200/70 dark:border-white/5 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-slate-700 dark:text-slate-300">WHO World Directory</span>
                </div>
                <div className="bg-white/80 dark:bg-slate-900/90 p-2.5 rounded-xl border border-slate-200/70 dark:border-white/5 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-slate-700 dark:text-slate-300">NEXT-1 Eligible</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">STATUTORY CODE</span>
              <span className="text-[#0D9488] dark:text-[#2DD4BF] font-bold">FMGL GAZETTE 2021</span>
            </div>
          </FrostedCard>

          {/* CARD 2: Direct Flight Trajectory Corridors (Tempo Elevation Trail) - Spans 6 cols */}
          <FrostedCard variant="default" className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="font-bold text-primary uppercase tracking-wider">
                  FLIGHT CORRIDORS & LOGISTICS
                </span>
                <span className="text-sky-600 dark:text-sky-400 font-bold text-[10px]">NON-STOP HUBS</span>
              </div>

              <div>
                <div className="text-4xl font-extrabold font-mono text-slate-950 dark:text-white tracking-tight">
                  3h 15m
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">
                  Shortest non-stop flight from New Delhi to Central Asian national universities.
                </span>
              </div>

              {/* Graphical Flight Corridors List */}
              <div className="space-y-2 pt-1 font-mono text-xs">
                <div className="bg-slate-50 dark:bg-slate-900/80 rounded-xl p-2.5 border border-slate-200/70 dark:border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-navy dark:text-white">DEL</span>
                    <Plane className="w-3.5 h-3.5 text-primary rotate-45" />
                    <span className="font-bold text-teal-600 dark:text-teal-400">ALA (Almaty)</span>
                  </div>
                  <span className="text-slate-500">3h 15m Direct</span>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/80 rounded-xl p-2.5 border border-slate-200/70 dark:border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-navy dark:text-white">DEL</span>
                    <Plane className="w-3.5 h-3.5 text-primary rotate-45" />
                    <span className="font-bold text-blue-600 dark:text-blue-400">TAS (Tashkent)</span>
                  </div>
                  <span className="text-slate-500">3h 00m Direct</span>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/80 rounded-xl p-2.5 border border-slate-200/70 dark:border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-navy dark:text-white">DEL</span>
                    <Plane className="w-3.5 h-3.5 text-primary rotate-45" />
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">SVO (Moscow)</span>
                  </div>
                  <span className="text-slate-500">6h 00m Direct</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">AIRPORT ESCORT</span>
              <span className="text-primary font-bold">CAMPUS TRANSIT INCLUDED</span>
            </div>
          </FrostedCard>

          {/* CARD 3: Dated INR Currency Conversion Benchmark - Spans 6 cols */}
          <FrostedCard variant="default" className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="font-bold text-[#D97706] dark:text-[#FBBF24] uppercase tracking-wider">
                  TRANSPARENT CURRENCY BENCHMARK
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold text-[10px]">ZERO HIDDEN CHARGES</span>
              </div>

              <div>
                <div className="text-4xl font-extrabold font-mono text-slate-950 dark:text-white tracking-tight">
                  ₹3.55 Lakh <span className="text-lg font-sans font-normal text-slate-400">/ yr</span>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">
                  Tuition benchmarked in official currency ($4,200 USD) with real-time conversion parity.
                </span>
              </div>

              {/* Currency Transparency Breakdown */}
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/70 dark:border-white/5 p-4 space-y-2 text-xs font-mono">
                <div className="flex justify-between items-center py-1 border-b border-slate-200/60 dark:border-white/5">
                  <span className="text-slate-400">Official USD Tuition:</span>
                  <span className="font-bold text-navy dark:text-white">$4,200 / yr</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-200/60 dark:border-white/5">
                  <span className="text-slate-400">Exchange Rate Benchmark:</span>
                  <span className="font-bold text-navy dark:text-white">1 USD = ₹86.40 INR</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-slate-400">Hostel & Heated Living:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">$600 – $800 / yr</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">PAYMENT ROUTE</span>
              <span className="text-navy dark:text-white font-bold">DIRECT UNIVERSITY BANK TRANSFER</span>
            </div>
          </FrostedCard>

          {/* CARD 4: Dedicated On-Campus Indian Living & Mess - Spans 6 cols */}
          <FrostedCard variant="tint-gold" className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="font-bold text-[#D97706] dark:text-[#FBBF24] uppercase tracking-wider">
                  CAMPUS LIVING & DINING AUDIT
                </span>
                <span className="text-[#D97706] dark:text-[#FBBF24] font-bold text-[10px]">100% INDIAN MESS</span>
              </div>

              <div>
                <div className="text-4xl font-extrabold font-mono text-slate-950 dark:text-white tracking-tight flex items-center gap-2">
                  <Utensils className="w-8 h-8 text-[#FDBA12]" />
                  <span>Indian Mess</span>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">
                  Dedicated on-campus dining halls staffed by permanent Indian cooks (Veg & Non-Veg).
                </span>
              </div>

              {/* Living Facilities Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
                <div className="bg-white/80 dark:bg-slate-900/90 p-3 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-400 block">HOSTEL AMENITIES</span>
                  <span className="font-bold text-navy dark:text-white text-xs">Centrally Heated</span>
                </div>
                <div className="bg-white/80 dark:bg-slate-900/90 p-3 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-400 block">SECURITY</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs">24/7 CCTV & Guards</span>
                </div>
                <div className="bg-white/80 dark:bg-slate-900/90 p-3 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-400 block">COMMUNITY</span>
                  <span className="font-bold text-navy dark:text-white text-xs">500+ Indian Seniors</span>
                </div>
                <div className="bg-white/80 dark:bg-slate-900/90 p-3 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-1">
                  <span className="text-[10px] text-slate-400 block">INDIAN GROCERIES</span>
                  <span className="font-bold text-navy dark:text-white text-xs">Walking Distance</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">STUDENT SAFETY</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">PHYSICALLY AUDITED</span>
            </div>
          </FrostedCard>
        </div>
      </div>
    </section>
  );
}
