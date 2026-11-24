'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Compass,
  Globe2,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Clock,
  Building2,
  Plane,
  Utensils,
  Layers,
  MapPin,
  Sparkles,
  ShieldCheck,
  Activity,
  Check,
} from 'lucide-react';
import FrostedCard from '@/components/ui/FrostedCard';

export default function BrandHero() {
  // Interactive state for India Quota Simulator
  const [selectedIndiaQuota, setSelectedIndiaQuota] = useState<'aiq' | 'state' | 'pvt'>('state');

  // Interactive state for Abroad Corridor Simulator
  const [selectedCountry, setSelectedCountry] = useState<'kz' | 'ru' | 'ge' | 'uz'>('kz');

  const handleConsultation = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('mmg-open-consultation'));
    }
  };

  const indiaQuotaData = {
    aiq: {
      label: 'All India 15%',
      tuition: '₹13,610 – ₹54,000',
      period: '/ yr',
      bond: '0 to 1 Year',
      bondNote: 'AIIMS & Central: Zero Bond',
      seats: '15,800 Govt Seats',
      hub: 'AIIMS & Premier Central Institutes',
      status: 'Open to All States by Merit',
      badge: 'MCC Centralized',
      accentColor: '#2D3A9E',
    },
    state: {
      label: 'State Quota 85%',
      tuition: '₹25,000 – ₹85,000',
      period: '/ yr',
      bond: '1 – 2 Years',
      bondNote: 'Compulsory District Service',
      seats: '42,000 Govt Seats',
      hub: 'State Govt Colleges (KGMU, BMCRI)',
      status: 'State Domicile Required',
      badge: 'State DME Merit',
      accentColor: '#FDBA12',
    },
    pvt: {
      label: 'Private Merit Q',
      tuition: '₹10.92L – ₹14.5L',
      period: '/ yr',
      bond: '1 Year',
      bondNote: 'KEA / UP DGME FRC Ceiling',
      seats: '48,000 Private Seats',
      hub: 'KEA Private Quota (KMC, JSS, Ramaiah)',
      status: 'Open to All India Merit',
      badge: 'FRC Regulated',
      accentColor: '#9A1B8E',
    },
  };

  const abroadCountryData = {
    kz: {
      name: 'Kazakhstan',
      code: 'KZ',
      tuition: '₹3.55 Lakh',
      usd: '$4,200 / yr',
      flight: '3h 15m Direct',
      flightFrom: 'Non-stop from New Delhi',
      hub: 'Al-Farabi Kazakh National University',
      beds: '2,400+ Clinical Beds',
      dining: 'Dedicated On-Campus Indian Mess',
      badge: '54 Mo English + 12 Mo Hospital',
      accentColor: '#1BA9B5',
    },
    ru: {
      name: 'Russia',
      code: 'RU',
      tuition: '₹3.80 Lakh',
      usd: '$4,500 / yr',
      flight: '6h Direct',
      flightFrom: 'Direct flights from Delhi/Mumbai',
      hub: 'Sechenov Moscow First State Medical',
      beds: '2,800+ Tertiary Beds',
      dining: 'Indian Cooks & Dedicated Hostels',
      badge: 'Bilateral Academic Accord',
      accentColor: '#2D3A9E',
    },
    ge: {
      name: 'Georgia',
      code: 'GE',
      tuition: '₹4.20 Lakh',
      usd: '$5,000 / yr',
      flight: '6h 30m Transit',
      flightFrom: 'Via Gulf Hubs (Dubai/Doha)',
      hub: 'Tbilisi State Medical University',
      beds: '850+ European Beds',
      dining: 'Indian Grocery & Kitchens',
      badge: 'ECTS European Transfer System',
      accentColor: '#9A1B8E',
    },
    uz: {
      name: 'Uzbekistan',
      code: 'UZ',
      tuition: '₹3.20 Lakh',
      usd: '$3,800 / yr',
      flight: '3h Direct',
      flightFrom: 'Direct flight from Delhi',
      hub: 'Tashkent Medical Academy',
      beds: '1,100+ Teaching Beds',
      dining: '100% Halal & Indian Mess',
      badge: 'NMC 2021 Compliant Syllabus',
      accentColor: '#1BA9B5',
    },
  };

  const activeQuota = indiaQuotaData[selectedIndiaQuota];
  const activeAbroad = abroadCountryData[selectedCountry];

  return (
    <section className="relative overflow-hidden bg-transparent text-navy dark:text-white pt-8 pb-16 sm:pt-14 sm:pb-24 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* ASYMMETRICAL EDITORIAL HEADER (Tempo & Cirrus Reference Style) */}
        <div className="max-w-6xl mx-auto mb-10 sm:mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.08] [text-shadow:_0_0_24px_rgba(255,255,255,0.9)] dark:[text-shadow:_0_0_24px_rgba(6,9,19,0.9)]">
                The independent advisory Indian families trust for{' '}
                <span className="text-primary font-serif italic font-normal">medical admissions.</span>
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base lg:text-lg text-slate-700 dark:text-slate-300 font-medium leading-relaxed [text-shadow:_0_0_16px_rgba(255,255,255,0.9)] dark:[text-shadow:_0_0_16px_rgba(6,9,19,0.9)]">
                Zero broker commissions. Zero fabricated seat allotments. Audited state fee circulars, real hospital bed counts, and honest dated currency benchmarks.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleConsultation}
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-xs sm:text-sm py-3 px-6 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:scale-95"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Book 1:1 Counseling</span>
                </button>
                <a
                  href="#dual-gateways"
                  className="inline-flex items-center gap-2 rounded-full backdrop-blur-2xl bg-white/80 dark:bg-slate-800/80 text-navy dark:text-white font-semibold text-xs sm:text-sm py-3 px-5 border border-white/80 dark:border-white/10 hover:bg-white dark:hover:bg-slate-700 transition-all shadow-sm active:scale-95"
                >
                  <Layers className="w-4 h-4 text-primary" />
                  <span>Explore Pathways</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* MASTER BENTO GRID SHOWCASE (Cirrus Glass & Tempo Bento Layout) */}
        {/* ============================================================== */}
        <div id="dual-gateways" className="max-w-6xl mx-auto space-y-6">
          {/* TOP BENTO ROW: DUAL INTERACTIVE ADMISSIONS CORRIDORS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* BENTO CARD 1: MBBS IN INDIA SIMULATOR (Cols 6) */}
            <FrostedCard variant="tint-gold" className="lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-5">
                {/* Header Pill */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase bg-[#FDBA12]/15 text-[#D97706] dark:text-[#FBBF24] border border-[#FDBA12]/30">
                    <Compass className="w-3.5 h-3.5" />
                    NATIONAL ADMISSIONS PORTAL
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-slate-400">
                    706 Medical Colleges Mapped
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-navy dark:text-white tracking-tight group-hover:text-primary transition-colors">
                    MBBS in India
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    MCC 15% All India Quota &bull; 85% State Domicile &bull; Audited Fee Regulatory Circulars
                  </p>
                </div>

                {/* Tactile Segmented Quota Switcher */}
                <div className="rounded-2xl backdrop-blur-md bg-white/60 dark:bg-slate-950/60 border border-slate-200/80 dark:border-white/10 p-3.5 space-y-3 shadow-inner">
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-200/50 dark:bg-slate-900 border border-slate-200/80 dark:border-white/5">
                    <button
                      type="button"
                      onClick={() => setSelectedIndiaQuota('aiq')}
                      className={`py-1.5 px-2 rounded-lg text-xs font-semibold font-mono transition-all text-center ${
                        selectedIndiaQuota === 'aiq'
                          ? 'bg-white dark:bg-slate-800 text-primary dark:text-white shadow-sm font-bold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-white'
                      }`}
                    >
                      AIQ 15%
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndiaQuota('state')}
                      className={`py-1.5 px-2 rounded-lg text-xs font-semibold font-mono transition-all text-center ${
                        selectedIndiaQuota === 'state'
                          ? 'bg-white dark:bg-slate-800 text-[#D97706] dark:text-[#FBBF24] shadow-sm font-bold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-white'
                      }`}
                    >
                      State 85%
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndiaQuota('pvt')}
                      className={`py-1.5 px-2 rounded-lg text-xs font-semibold font-mono transition-all text-center ${
                        selectedIndiaQuota === 'pvt'
                          ? 'bg-white dark:bg-slate-800 text-[#9333EA] dark:text-[#C084FC] shadow-sm font-bold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-white'
                      }`}
                    >
                      Pvt Merit Q
                    </button>
                  </div>

                  {/* Clean 2-Column Telemetry Display */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-white/80 dark:bg-slate-900/90 p-2.5 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-0.5">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        Audited Tuition
                      </span>
                      <span className="text-sm font-mono font-bold text-navy dark:text-white block">
                        {activeQuota.tuition}{' '}
                        <span className="text-xs font-normal text-slate-400">{activeQuota.period}</span>
                      </span>
                    </div>

                    <div className="bg-white/80 dark:bg-slate-900/90 p-2.5 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-0.5">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        Mandatory Bond
                      </span>
                      <span className="text-sm font-mono font-bold text-amber-600 dark:text-amber-400 block truncate">
                        {activeQuota.bond}
                      </span>
                    </div>
                  </div>

                  {/* Regulatory Footnote */}
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between pt-0.5">
                    <span>{activeQuota.seats}</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      {activeQuota.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-5 relative z-10">
                <Link
                  href="/mbbs-in-india"
                  className="w-full inline-flex items-center justify-between rounded-full bg-navy dark:bg-slate-800 text-white font-bold text-xs sm:text-sm py-3 px-5 group-hover:bg-primary transition-all duration-200 shadow-md"
                >
                  <span>Explore MBBS in India</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FrostedCard>

            {/* BENTO CARD 2: MBBS ABROAD SIMULATOR (Cols 6) */}
            <FrostedCard variant="tint-teal" className="lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-5">
                {/* Header Pill */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase bg-[#1BA9B5]/15 text-[#0D9488] dark:text-[#2DD4BF] border border-[#1BA9B5]/30">
                    <Globe2 className="w-3.5 h-3.5" />
                    GLOBAL ACCREDITED PORTAL
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-slate-400">
                    NMC 2021 Gazette Compliant
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-navy dark:text-white tracking-tight group-hover:text-[#1BA9B5] transition-colors">
                    MBBS Abroad
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Strict NMC 2021 Gazette Verification &bull; 100% English Medium &bull; Dated INR Ledgers
                  </p>
                </div>

                {/* Tactile Country Pill Switcher */}
                <div className="rounded-2xl backdrop-blur-md bg-white/60 dark:bg-slate-950/60 border border-slate-200/90 dark:border-white/10 p-3.5 space-y-3 shadow-inner">
                  <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-slate-200/50 dark:bg-slate-900 border border-slate-200/80 dark:border-white/5">
                    {(['kz', 'ru', 'ge', 'uz'] as const).map((key) => {
                      const data = abroadCountryData[key];
                      const isSelected = selectedCountry === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSelectedCountry(key)}
                          className={`py-1.5 px-1 rounded-lg text-xs font-semibold font-mono transition-all text-center ${
                            isSelected
                              ? 'bg-white dark:bg-slate-800 text-[#0D9488] dark:text-[#2DD4BF] shadow-sm font-bold'
                              : 'text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-white'
                          }`}
                        >
                          {data.name}
                        </button>
                      );
                    })}
                  </div>

                  {/* Clean 2-Column Telemetry Display */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-white/80 dark:bg-slate-900/90 p-2.5 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-0.5">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        Annual Tuition
                      </span>
                      <span className="text-sm font-mono font-bold text-navy dark:text-white block">
                        {activeAbroad.tuition}{' '}
                        <span className="text-xs font-normal text-slate-400">({activeAbroad.usd})</span>
                      </span>
                    </div>

                    <div className="bg-white/80 dark:bg-slate-900/90 p-2.5 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-0.5">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        Flight Duration
                      </span>
                      <span className="text-sm font-mono font-bold text-teal-600 dark:text-teal-400 block truncate">
                        {activeAbroad.flight}
                      </span>
                    </div>
                  </div>

                  {/* Micro Dining & Travel Footnote */}
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between pt-0.5">
                    <span className="flex items-center gap-1">
                      <Utensils className="w-3 h-3 text-[#FDBA12]" />
                      <span>{activeAbroad.dining}</span>
                    </span>
                    <span className="text-sky-600 dark:text-sky-400 font-semibold">
                      {activeAbroad.flightFrom}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-5 relative z-10">
                <Link
                  href="/mbbs-abroad"
                  className="w-full inline-flex items-center justify-between rounded-full bg-navy dark:bg-slate-800 text-white font-bold text-xs sm:text-sm py-3 px-5 group-hover:bg-[#1BA9B5] transition-all duration-200 shadow-md"
                >
                  <span>Explore MBBS Abroad</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FrostedCard>
          </div>

          {/* BOTTOM BENTO ROW: 4 MODULAR TELEMETRY CARDS (Tempo 21-Days Style) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 items-stretch">
            {/* BENTO STAT 1: Zero Broker Cuts */}
            <FrostedCard variant="default" className="lg:col-span-3 p-5 sm:p-6 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="font-bold text-[#D97706] dark:text-[#FBBF24]">COMMISSION AUDIT</span>
                  <ShieldCheck className="w-4 h-4 text-[#FDBA12]" />
                </div>
                <div>
                  <div className="text-4xl font-extrabold font-mono text-slate-950 dark:text-white tracking-tight">
                    ₹0
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">
                    Broker commissions. Strict centralized state fee receipts only.
                  </span>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-[10px] font-mono">
                <span className="text-slate-400">BENCHMARK</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">100% REGULATED</span>
              </div>
            </FrostedCard>

            {/* BENTO STAT 2: 706 Medical Colleges */}
            <FrostedCard variant="default" className="lg:col-span-3 p-5 sm:p-6 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="font-bold text-primary">COLLEGE DIRECTORY</span>
                  <Building2 className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="text-4xl font-extrabold font-mono text-slate-950 dark:text-white tracking-tight">
                    706
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">
                    Institutions mapped with audited gazettes & clinical bed quotas.
                  </span>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-[10px] font-mono">
                <span className="text-slate-400">STATUTORY CODE</span>
                <span className="text-primary font-bold">NMC ACT 2019</span>
              </div>
            </FrostedCard>

            {/* BENTO STAT 3: 2,800+ Hospital Beds */}
            <FrostedCard variant="default" className="lg:col-span-3 p-5 sm:p-6 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="font-bold text-[#0D9488] dark:text-[#2DD4BF]">CLINICAL SCALE</span>
                  <Activity className="w-4 h-4 text-[#1BA9B5]" />
                </div>
                <div>
                  <div className="text-4xl font-extrabold font-mono text-slate-950 dark:text-white tracking-tight">
                    2,800+
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">
                    Tertiary clinical beds audited per accredited medical campus.
                  </span>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-[10px] font-mono">
                <span className="text-slate-400">INSPECTION</span>
                <span className="text-teal-600 dark:text-teal-400 font-bold">PHYSICALLY AUDITED</span>
              </div>
            </FrostedCard>

            {/* BENTO STAT 4: Dark Contrast Advisory Card (Tempo 148 bpm Style) */}
            <FrostedCard variant="dark" className="lg:col-span-3 p-5 sm:p-6 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="font-bold text-sky-400">DIRECT ADVISORY</span>
                  <Clock className="w-4 h-4 text-sky-400" />
                </div>
                <div>
                  <div className="text-4xl font-extrabold font-mono text-white tracking-tight flex items-baseline gap-1">
                    <span>&lt; 15</span>
                    <span className="text-lg font-sans font-normal text-slate-400">mins</span>
                  </div>
                  <span className="text-xs text-slate-300 block mt-1">
                    Direct access to registered NMC doctors. Zero call centers.
                  </span>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono">
                <span className="text-slate-400">PROTOCOL</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  LIVE TELEMETRY
                </span>
              </div>
            </FrostedCard>
          </div>
        </div>

        {/* Regulatory Accreditation Strip */}
        <div className="max-w-5xl mx-auto pt-10 mt-10 border-t border-slate-200/60 dark:border-white/10 text-center">
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-slate-400 dark:text-slate-500 block mb-3">
            STATUTORY ACCREDITATION & LEGAL CODES
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              National Medical Commission (NMC Act 2019)
            </span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
              Medical Counselling Committee (MCC AIQ)
            </span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              State DME & Fee Regulatory Committees
            </span>
            <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">•</span>
            <span className="flex items-center gap-1.5 hidden sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
              WHO World Directory & WFME Standards
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
