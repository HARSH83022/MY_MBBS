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
  TrendingUp,
  XCircle,
  FileCheck,
} from 'lucide-react';
import FrostedCard from '@/components/ui/FrostedCard';
import RubberSegment from '@/components/ui/RubberSegment';
import { useTheme } from '@/components/theme/ThemeContext';

export default function BrandHero() {
  const { theme } = useTheme();
  // Interactive state for India Quota Simulator
  const [selectedIndiaQuota, setSelectedIndiaQuota] = useState<'aiq' | 'state' | 'pvt'>('state');

  // Interactive state for Abroad Corridor Simulator
  const [selectedCountry, setSelectedCountry] = useState<'kz' | 'ru' | 'ge' | 'uz'>('kz');

  // Interactive state for Historical Score Histogram
  const [activeHistYear, setActiveHistYear] = useState<number>(2026);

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
      seatShare: 15,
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
      seatShare: 45,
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
      seatShare: 40,
    },
  };

  const abroadCountryData = {
    kz: {
      name: 'Kazakhstan',
      code: 'KZ',
      tuition: '₹3.55 Lakh',
      usd: '$4,200 / yr',
      flight: '3h 15m Direct',
      fromCode: 'DEL',
      toCode: 'ALA',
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
      fromCode: 'DEL',
      toCode: 'SVO',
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
      fromCode: 'BOM',
      toCode: 'TBS',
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
      fromCode: 'DEL',
      toCode: 'TAS',
      hub: 'Tashkent Medical Academy',
      beds: '1,100+ Teaching Beds',
      dining: '100% Halal & Indian Mess',
      badge: 'NMC 2021 Compliant Syllabus',
      accentColor: '#1BA9B5',
    },
  };

  const activeQuota = indiaQuotaData[selectedIndiaQuota];
  const activeAbroad = abroadCountryData[selectedCountry];

  const historicalCutoffs = [
    { year: 2022, score: 520, height: '58%', rank: '28k AIR' },
    { year: 2023, score: 535, height: '68%', rank: '24k AIR' },
    { year: 2024, score: 542, height: '76%', rank: '21k AIR' },
    { year: 2025, score: 548, height: '84%', rank: '18k AIR' },
    { year: 2026, score: 554, height: '94%', rank: '15k AIR (Proj)' },
  ];

  return (
    <section className="relative overflow-hidden bg-transparent text-navy dark:text-white pt-12 pb-20 sm:pt-20 sm:pb-32 transition-colors duration-300">
      {/* Radiant Amber Atmospheric Spotlight behind Hero Header */}
      <div
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[800px] h-[480px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.15),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.12),transparent_70%)] blur-2xl"
        aria-hidden="true"
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ============================================================== */}
        {/* SENIOR EDITORIAL HERO HEADER                                   */}
        {/* Centered grand hierarchy, amber highlighted box, avatar stat   */}
        {/* ============================================================== */}
        <div className="max-w-5xl mx-auto mb-16 sm:mb-24 text-center space-y-6 sm:space-y-8 pt-4 sm:pt-6">
          {/* Master Headline with Highlighted Bounding Box */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.14] sm:leading-[1.10] [text-shadow:_0_0_24px_rgba(255,255,255,0.9)] dark:[text-shadow:_0_0_24px_rgba(6,9,19,0.9)]">
            The Independent Advisory Indian Families Trust For{' '}
            <span className="relative inline-flex items-center px-2.5 sm:px-4 py-0.5 sm:py-1 mx-1 rounded-md sm:rounded-lg border-[2px] border-[#D97706] dark:border-[#FBBF24] bg-amber-100/90 dark:bg-[#FBBF24]/15 text-slate-950 dark:text-white shadow-[0_4px_16px_rgba(217,119,6,0.22),_0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_0_28px_rgba(251,191,36,0.38)]">
              Medical Admissions
            </span>
          </h1>

          {/* Subtitle / Value Proposition */}
          <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-700 dark:text-slate-300 font-medium leading-relaxed [text-shadow:_0_0_16px_rgba(255,255,255,0.9)] dark:[text-shadow:_0_0_16px_rgba(6,9,19,0.9)]">
            Zero broker commissions. Zero fabricated seat allotments. Audited state fee circulars, real hospital bed counts, and honest dated currency benchmarks.
          </p>

          {/* Social Proof: Avatar Stack + Stat (Sheryians Reference Style) */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <div className="flex -space-x-2.5 overflow-hidden p-0.5">
              {/* Doctor / Scholar 1 */}
              <div className="inline-block h-8 w-8 sm:h-9 sm:w-9 rounded-full ring-2 ring-white dark:ring-slate-900 bg-gradient-to-tr from-sky-600 to-cyan-400 flex items-center justify-center text-white text-[11px] font-bold shadow-sm" title="Dr. Amit Deshmukh · NMC 48920">
                AD
              </div>
              {/* Doctor / Scholar 2 */}
              <div className="inline-block h-8 w-8 sm:h-9 sm:w-9 rounded-full ring-2 ring-white dark:ring-slate-900 bg-gradient-to-tr from-amber-600 to-orange-400 flex items-center justify-center text-white text-[11px] font-bold shadow-sm" title="Dr. Priya Rao · KMC 31204">
                PR
              </div>
              {/* Doctor / Scholar 3 */}
              <div className="inline-block h-8 w-8 sm:h-9 sm:w-9 rounded-full ring-2 ring-white dark:ring-slate-900 bg-gradient-to-tr from-purple-600 to-indigo-400 flex items-center justify-center text-white text-[11px] font-bold shadow-sm" title="Dr. Rajesh Nair · TNC 19844">
                RN
              </div>
              {/* Doctor / Scholar 4 */}
              <div className="inline-block h-8 w-8 sm:h-9 sm:w-9 rounded-full ring-2 ring-white dark:ring-slate-900 bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white text-[11px] font-bold shadow-sm" title="Dr. Neha Sharma · DMC 62100">
                NS
              </div>
            </div>

            <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
              <span className="text-[#B45309] dark:text-[#FBBF24] font-extrabold font-mono">1 Million+</span>{' '}
              Aspirants &amp; parents relying on statutory admissions data
            </div>
          </div>

          {/* Action Button Cluster (Unchanged styles, centered layout) */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
            <button
              type="button"
              onClick={handleConsultation}
              className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-sm py-3.5 px-7 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:scale-95"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book 1:1 Counseling</span>
            </button>
            <a
              href="#dual-gateways"
              className="inline-flex items-center gap-2 rounded-full backdrop-blur-2xl bg-white/90 dark:bg-slate-800/80 text-navy dark:text-white font-semibold text-sm py-3.5 px-6 border border-slate-200/90 dark:border-white/10 hover:bg-white dark:hover:bg-slate-700 transition-all shadow-[0_2px_8px_rgba(0,0,0,0.05)] active:scale-95"
            >
              <Layers className="w-4 h-4 text-primary" />
              <span>Explore Pathways</span>
            </a>
          </div>
        </div>

        {/* ============================================================== */}
        {/* MASTER BENTO GRID SHOWCASE (Cirrus Glass & Tempo Bento Layout) */}
        {/* ============================================================== */}
        <div id="dual-gateways" className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
          {/* TOP BENTO ROW: DUAL INTERACTIVE ADMISSIONS CORRIDORS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* BENTO CARD 1: MBBS IN INDIA SIMULATOR (Cols 6) */}
            <FrostedCard variant="tint-gold" className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
              <div className="space-y-6">
                {/* Header Info */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold font-mono uppercase bg-[#FDBA12]/15 text-[#D97706] dark:text-[#FBBF24] border border-[#FDBA12]/30">
                    <Compass className="w-3.5 h-3.5" />
                    NATIONAL ADMISSIONS PORTAL
                  </span>
                  <span className="text-xs font-mono font-semibold text-slate-400">
                    706 Medical Colleges Mapped
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-navy dark:text-white tracking-tight group-hover:text-primary transition-colors">
                    MBBS in India
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5">
                    MCC 15% All India Quota &bull; 85% State Domicile &bull; Audited Fee Regulatory Circulars
                  </p>
                </div>

                {/* Tactile Segmented Quota Switcher */}
                <div className="rounded-2xl backdrop-blur-md bg-white/60 dark:bg-slate-950/60 border border-slate-200/80 dark:border-white/10 p-4 space-y-4 shadow-inner">
                  <RubberSegment
                    items={[
                      { value: 'aiq', label: 'AIQ 15%' },
                      { value: 'state', label: 'State 85%' },
                      { value: 'pvt', label: 'Pvt Merit Q' },
                    ]}
                    value={selectedIndiaQuota}
                    onChange={(val) => setSelectedIndiaQuota(val as 'aiq' | 'state' | 'pvt')}
                    size="sm"
                    radius={12}
                    inset={2}
                    equalSlots
                    stretch={75}
                    squash={2}
                    glide={60}
                    draggable
                    trackColor={theme === 'dark' ? 'rgba(15, 23, 42, 0.85)' : '#E2E8F0'}
                    thumbColor="#2563EB"
                    textColor={theme === 'dark' ? '#94a3b8' : '#0F172A'}
                    activeTextColor="#ffffff"
                    className="w-full shadow-inner border border-slate-200/80 dark:border-white/10 font-mono text-xs font-bold"
                    aria-label="Select India Quota Tier"
                  />

                  {/* VISUAL COMPONENT 1: Quota Seat Distribution Bar Meter (Tempo Style) */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between items-center text-[11px] font-mono">
                      <span className="text-slate-400">All India Seat Allocation Share</span>
                      <span className="font-bold text-navy dark:text-white">{activeQuota.seats}</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden flex">
                      <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: '15%' }} title="AIQ 15%" />
                      <div className="h-full bg-amber-400 transition-all duration-500" style={{ width: '45%' }} title="State Quota 45%" />
                      <div className="h-full bg-purple-500 transition-all duration-500" style={{ width: '40%' }} title="Pvt Merit 40%" />
                    </div>
                  </div>

                  {/* 2-Column Telemetry Display */}
                  <div className="grid grid-cols-2 gap-2.5 text-xs pt-1">
                    <div className="bg-white/80 dark:bg-slate-900/90 p-3 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-1">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        Audited Tuition
                      </span>
                      <span className="text-sm font-mono font-bold text-navy dark:text-white block">
                        {activeQuota.tuition}{' '}
                        <span className="text-xs font-normal text-slate-400">{activeQuota.period}</span>
                      </span>
                    </div>

                    <div className="bg-white/80 dark:bg-slate-900/90 p-3 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-1">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        Mandatory Bond
                      </span>
                      <span className="text-sm font-mono font-bold text-amber-600 dark:text-amber-400 block truncate">
                        {activeQuota.bond}
                      </span>
                    </div>
                  </div>

                  {/* Regulatory Footnote */}
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between pt-1">
                    <span className="text-slate-400">{activeQuota.hub}</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      {activeQuota.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 relative z-10">
                <Link
                  href="/mbbs-in-india"
                  className="w-full inline-flex items-center justify-between rounded-full bg-navy dark:bg-slate-800 text-white font-bold text-sm py-3.5 px-6 group-hover:bg-primary transition-all duration-200 shadow-md"
                >
                  <span>Explore MBBS in India</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FrostedCard>

            {/* BENTO CARD 2: MBBS ABROAD SIMULATOR (Cols 6) */}
            <FrostedCard variant="tint-teal" className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
              <div className="space-y-6">
                {/* Header Info */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold font-mono uppercase bg-[#1BA9B5]/15 text-[#0D9488] dark:text-[#2DD4BF] border border-[#1BA9B5]/30">
                    <Globe2 className="w-3.5 h-3.5" />
                    GLOBAL ACCREDITED PORTAL
                  </span>
                  <span className="text-xs font-mono font-semibold text-slate-400">
                    NMC 2021 Gazette Compliant
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-navy dark:text-white tracking-tight group-hover:text-[#1BA9B5] transition-colors">
                    MBBS Abroad
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5">
                    Strict NMC 2021 Gazette Verification &bull; 100% English Medium &bull; Dated INR Ledgers
                  </p>
                </div>

                {/* Tactile Country Switcher */}
                <div className="rounded-2xl backdrop-blur-md bg-white/60 dark:bg-slate-950/60 border border-slate-200/90 dark:border-white/10 p-4 space-y-4 shadow-inner">
                  <RubberSegment
                    items={[
                      { value: 'kz', label: 'Kazakhstan' },
                      { value: 'ru', label: 'Russia' },
                      { value: 'ge', label: 'Georgia' },
                      { value: 'uz', label: 'Uzbekistan' },
                    ]}
                    value={selectedCountry}
                    onChange={(val) => setSelectedCountry(val as 'kz' | 'ru' | 'ge' | 'uz')}
                    size="sm"
                    radius={12}
                    inset={2}
                    equalSlots
                    stretch={75}
                    squash={2}
                    glide={60}
                    draggable
                    trackColor={theme === 'dark' ? 'rgba(15, 23, 42, 0.85)' : '#E2E8F0'}
                    thumbColor="#0D9488"
                    textColor={theme === 'dark' ? '#94a3b8' : '#0F172A'}
                    activeTextColor="#ffffff"
                    className="w-full shadow-inner border border-slate-200/80 dark:border-white/10 font-mono text-xs font-bold"
                    aria-label="Select MBBS Abroad Country"
                  />

                  {/* VISUAL COMPONENT 2: Flight Path Trajectory Graphic (Tempo Style) */}
                  <div className="bg-white/70 dark:bg-slate-900/80 rounded-xl p-3 border border-slate-200/70 dark:border-white/5 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="h-6 w-6 rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold text-[10px]">
                        {activeAbroad.fromCode}
                      </span>
                      <span className="text-slate-400 text-[11px]">Delhi</span>
                    </div>

                    <div className="flex-1 mx-3 flex items-center justify-center relative">
                      <div className="w-full border-t border-dashed border-slate-300 dark:border-slate-700" />
                      <div className="absolute px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] text-[#0D9488] dark:text-[#2DD4BF] font-bold flex items-center gap-1 border border-slate-200 dark:border-white/10">
                        <Plane className="w-2.5 h-2.5" />
                        <span>{activeAbroad.flight}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 text-[11px]">{activeAbroad.name}</span>
                      <span className="h-6 w-6 rounded-full bg-teal-500/15 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-[10px]">
                        {activeAbroad.toCode}
                      </span>
                    </div>
                  </div>

                  {/* 2-Column Telemetry Display */}
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="bg-white/80 dark:bg-slate-900/90 p-3 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-1">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        Annual Tuition
                      </span>
                      <span className="text-sm font-mono font-bold text-navy dark:text-white block">
                        {activeAbroad.tuition}{' '}
                        <span className="text-xs font-normal text-slate-400">({activeAbroad.usd})</span>
                      </span>
                    </div>

                    <div className="bg-white/80 dark:bg-slate-900/90 p-3 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-1">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        Hospital Scale
                      </span>
                      <span className="text-sm font-mono font-bold text-teal-600 dark:text-teal-400 block truncate">
                        {activeAbroad.beds}
                      </span>
                    </div>
                  </div>

                  {/* Food & Living Footnote */}
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between pt-1">
                    <span className="flex items-center gap-1.5">
                      <Utensils className="w-3.5 h-3.5 text-[#FDBA12]" />
                      <span>{activeAbroad.dining}</span>
                    </span>
                    <span className="text-sky-600 dark:text-sky-400 font-semibold">
                      {activeAbroad.badge}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 relative z-10">
                <Link
                  href="/mbbs-abroad"
                  className="w-full inline-flex items-center justify-between rounded-full bg-navy dark:bg-slate-800 text-white font-bold text-sm py-3.5 px-6 group-hover:bg-[#1BA9B5] transition-all duration-200 shadow-md"
                >
                  <span>Explore MBBS Abroad</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FrostedCard>
          </div>

          {/* ============================================================== */}
          {/* BOTTOM BENTO ROW: TACTILE TELEMETRY COMPONENTS (Tempo Style)   */}
          {/* ============================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* COMPONENT A: Hospital Bed Capacity & Patient Inflow Curve (Tempo Elevation Spline!) - Spans 7 cols */}
            <FrostedCard variant="default" className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="font-bold text-[#0D9488] dark:text-[#2DD4BF] uppercase tracking-wider">
                    CLINICAL SCALE & INFLOW CURVE
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 text-[10px] font-bold">
                    <Activity className="w-3 h-3" />
                    PHYSICAL INSPECTION AUDIT
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <div className="text-4xl sm:text-5xl font-extrabold font-mono text-slate-950 dark:text-white tracking-tight">
                      2,800+
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">
                      Tertiary teaching hospital beds audited per accredited medical campus.
                    </span>
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-xs text-slate-400 block">Avg. Bed Occupancy</span>
                    <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">92.4%</span>
                  </div>
                </div>

                {/* GRAPHICAL TELEMETRY: 24-Hour Patient Inflow Spline (Tempo Topographic Style) */}
                <div className="relative pt-3 pb-1">
                  <div className="rounded-2xl bg-slate-50/80 dark:bg-slate-950/70 border border-slate-200/80 dark:border-white/5 p-4 overflow-hidden relative">
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-2">
                      <span>24-HOUR CLINICAL PATIENT INTAKE</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        PEAK PATIENT DENSITY
                      </span>
                    </div>

                    {/* SVG Curve with Gradient Fill and Peak Beacon */}
                    <div className="relative h-28 w-full">
                      <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 500 100">
                        <defs>
                          <linearGradient id="curveGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#1BA9B5" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#1BA9B5" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        {/* Area fill */}
                        <path
                          d="M 0,85 Q 80,75 140,55 T 260,25 T 380,45 T 500,60 L 500,100 L 0,100 Z"
                          fill="url(#curveGradient)"
                        />
                        {/* Spline line */}
                        <path
                          d="M 0,85 Q 80,75 140,55 T 260,25 T 380,45 T 500,60"
                          fill="none"
                          stroke="#0D9488"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        {/* Peak Beacon Dot */}
                        <circle cx="260" cy="25" r="5" fill="#F97316" />
                        <circle cx="260" cy="25" r="9" fill="none" stroke="#F97316" strokeWidth="1.5" opacity="0.6" className="animate-ping" />
                      </svg>

                      {/* Floating Peak Tooltip */}
                      <div className="absolute top-1 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded shadow">
                        Live: 2,420 Patients Admitted
                      </div>
                    </div>

                    {/* 3 Telemetry Pillars Below Curve */}
                    <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-200/60 dark:border-white/5 text-[11px] font-mono text-center">
                      <div>
                        <span className="text-slate-400 block text-[10px]">DAILY OPD</span>
                        <span className="font-bold text-navy dark:text-white">4,200+ Cases</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">EMERGENCY OTS</span>
                        <span className="font-bold text-navy dark:text-white">14 Modular</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">BED:STUDENT</span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">14:1 Ratio</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">MINIMUM BENCHMARK</span>
                <span className="text-teal-600 dark:text-teal-400 font-bold">&gt;1,000 NMC MANDATORY</span>
              </div>
            </FrostedCard>

            {/* COMPONENT B: Direct Advisory Dial & Doctor Table (Tempo Watch Face & Sensors!) - Spans 5 cols */}
            <FrostedCard variant="dark" className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="font-bold text-sky-400 uppercase tracking-wider">
                    DIRECT ADVISORY TELEMETRY
                  </span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1.5 text-[10px]">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE ON-DUTY
                  </span>
                </div>

                {/* TEMPO WATCH FACE: Circular Dial with Speedometer Arc */}
                <div className="flex items-center gap-6 py-2">
                  <div className="relative h-28 w-28 shrink-0 flex items-center justify-center">
                    <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="#1E293B" strokeWidth="8" />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="#F97316"
                        strokeWidth="8"
                        strokeDasharray="251"
                        strokeDashoffset="60"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center justify-center text-center">
                      <span className="text-2xl font-extrabold font-mono text-white tracking-tight">
                        &lt; 15
                      </span>
                      <span className="text-[9px] font-mono uppercase text-amber-400 font-bold">
                        MINS
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-lg font-bold text-white block">
                      Same-Day Doctor SLA
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Zero telecallers or lead brokers. Direct encrypted access to licensed medical counselors.
                    </p>
                  </div>
                </div>

                {/* SENSOR-STYLE DOCTOR SPECIFICATION TABLE (Tempo Reference) */}
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-bold flex items-center justify-center">
                        AD
                      </span>
                      <span className="text-white text-[11px]">Dr. Amit Deshmukh</span>
                    </div>
                    <span className="text-emerald-400 text-[10px]">NMC 48920-MH</span>
                  </div>

                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-bold flex items-center justify-center">
                        NS
                      </span>
                      <span className="text-white text-[11px]">Dr. Neha Sen</span>
                    </div>
                    <span className="text-sky-400 text-[10px]">FMGL / WHO Lead</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-teal-500/20 text-teal-400 text-[10px] font-bold flex items-center justify-center">
                        RS
                      </span>
                      <span className="text-white text-[11px]">Dr. Rajesh Sharma</span>
                    </div>
                    <span className="text-amber-400 text-[10px]">MCC AIQ Head</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">DATA PRIVACY</span>
                <span className="text-white font-bold">100% ENCRYPTED VAULT</span>
              </div>
            </FrostedCard>

            {/* COMPONENT C: 5-Year NEET Cutoff Histogram (Tempo 7-Day Bar Histogram!) - Spans 6 cols */}
            <FrostedCard variant="default" className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="font-bold text-primary uppercase tracking-wider">
                    CUTOFF STABILITY HISTOGRAM
                  </span>
                  <span className="text-slate-400 text-[10px]">5 ADMISSIONS CYCLES</span>
                </div>

                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-4xl font-extrabold font-mono text-slate-950 dark:text-white tracking-tight">
                      554
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">
                      Expected 2026 State Quota General Merit benchmark.
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    85% RETENTION
                  </span>
                </div>

                {/* TEMPO 7-DAY BAR HISTOGRAM COMPONENT */}
                <div className="rounded-2xl bg-slate-50/80 dark:bg-slate-950/70 border border-slate-200/80 dark:border-white/5 p-4 space-y-3">
                  <div className="h-28 flex items-end justify-between gap-3 pt-6 px-2">
                    {historicalCutoffs.map((item) => {
                      const isActive = activeHistYear === item.year;
                      return (
                        <div
                          key={item.year}
                          onClick={() => setActiveHistYear(item.year)}
                          className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end cursor-pointer group"
                        >
                          {/* Active score bubble */}
                          {isActive && (
                            <span className="text-[10px] font-mono font-bold text-white bg-[#F97316] px-1.5 py-0.5 rounded shadow scale-105 animate-bounce">
                              {item.score}
                            </span>
                          )}
                          <div
                            style={{ height: item.height }}
                            className={`w-full rounded-t-lg transition-all duration-300 ${
                              isActive
                                ? 'bg-[#F97316] shadow-md shadow-orange-500/30'
                                : 'bg-slate-300 dark:bg-slate-700 group-hover:bg-slate-400'
                            }`}
                          />
                          <span
                            className={`text-[10px] font-mono transition-colors ${
                              isActive
                                ? 'font-bold text-navy dark:text-white'
                                : 'text-slate-400'
                            }`}
                          >
                            {item.year}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 border-t border-slate-200/60 dark:border-white/5 pt-2">
                    <span>Click any year to inspect cutoff trajectory</span>
                    <span className="font-bold text-primary">
                      {historicalCutoffs.find((h) => h.year === activeHistYear)?.rank}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">ALGORITHM</span>
                <span className="text-primary font-bold">STATE DME MERIT AUDITED</span>
              </div>
            </FrostedCard>

            {/* COMPONENT D: Commission Audit & Centralized Fee Matrix (Tempo Clean Sensor List) - Spans 6 cols */}
            <FrostedCard variant="default" className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="font-bold text-[#D97706] dark:text-[#FBBF24] uppercase tracking-wider">
                    COMMISSION & FEE AUDIT
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold text-[10px]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    100% REGULATED
                  </span>
                </div>

                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-4xl font-extrabold font-mono text-slate-950 dark:text-white tracking-tight">
                      ₹0
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">
                      Broker commissions. Strict centralized state treasury drafts only.
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                    ZERO MARKUPS
                  </span>
                </div>

                {/* VISUAL MATRIX: Direct State Route vs Broker Scam */}
                <div className="rounded-2xl bg-slate-50/80 dark:bg-slate-950/70 border border-slate-200/80 dark:border-white/5 p-4 space-y-2.5 text-xs font-mono">
                  {/* Verified State Route */}
                  <div className="flex items-center justify-between p-2 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/20 border border-emerald-500/20">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="font-bold text-slate-800 dark:text-slate-100 text-[11px]">
                        MMG Centralized State Route
                      </span>
                    </div>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      ₹0 Extra Fees
                    </span>
                  </div>

                  {/* Struck-through Broker Scam */}
                  <div className="flex items-center justify-between p-2 rounded-xl bg-rose-50/80 dark:bg-rose-950/20 border border-rose-500/20 opacity-80">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                      <span className="text-slate-500 dark:text-slate-400 text-[11px] line-through">
                        Unregulated Broker "Seat Donation"
                      </span>
                    </div>
                    <span className="text-rose-500 font-bold line-through">
                      ₹15L – ₹25L Scam
                    </span>
                  </div>

                  {/* 3 Checkpoint Pills */}
                  <div className="grid grid-cols-3 gap-1.5 pt-1 text-[10px] text-center text-slate-500">
                    <div className="bg-white/80 dark:bg-slate-900 p-1.5 rounded-lg border border-slate-200/70 dark:border-white/5">
                      State Fee Circular
                    </div>
                    <div className="bg-white/80 dark:bg-slate-900 p-1.5 rounded-lg border border-slate-200/70 dark:border-white/5">
                      FRC Regulated
                    </div>
                    <div className="bg-white/80 dark:bg-slate-900 p-1.5 rounded-lg border border-slate-200/70 dark:border-white/5">
                      Court Mandated
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">STATUTORY CODE</span>
                <span className="text-navy dark:text-white font-bold">NMC ACT 2019 § 14</span>
              </div>
            </FrostedCard>
          </div>
        </div>

        {/* Regulatory Accreditation Strip with generous breathing room */}
        <div className="max-w-5xl mx-auto pt-16 mt-16 sm:pt-20 sm:mt-20 border-t border-slate-200/60 dark:border-white/10 text-center">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-slate-400 dark:text-slate-500 block mb-4">
            STATUTORY ACCREDITATION & LEGAL CODES
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              National Medical Commission (NMC Act 2019)
            </span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-sky-500" />
              Medical Counselling Committee (MCC AIQ)
            </span>
            <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">•</span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-indigo-500" />
              State DME & Fee Regulatory Committees
            </span>
            <span className="text-slate-300 dark:text-slate-600 hidden md:inline">•</span>
            <span className="flex items-center gap-2 hidden md:flex">
              <span className="h-2 w-2 rounded-full bg-purple-500" />
              WHO World Directory & WFME Standards
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
