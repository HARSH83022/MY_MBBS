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
} from 'lucide-react';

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
    <section className="relative overflow-hidden bg-transparent text-navy dark:text-white pt-8 pb-14 sm:pt-12 sm:pb-20 transition-colors duration-300">
      {/* Subtle brand tint orbs */}
      <div className="absolute -left-32 top-8 h-[420px] w-[420px] rounded-full bg-[#FDBA12]/6 blur-3xl pointer-events-none" />
      <div className="absolute -right-28 top-8 h-[420px] w-[420px] rounded-full bg-[#1BA9B5]/6 blur-3xl pointer-events-none" />
      <div className="absolute left-1/3 bottom-0 h-96 w-96 rounded-full bg-[#2D3A9E]/5 blur-3xl pointer-events-none" />
      <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-[#9A1B8E]/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* 4-Color Brand DNA Pill Badge */}
        <div className="flex justify-center mb-5 sm:mb-6">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-navy dark:text-blue-100 border border-slate-200/90 dark:border-white/10 shadow-soft-sm">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#FDBA12]" />
              <span className="font-mono text-[11px] text-[#D97706] dark:text-[#FBBF24]">₹0 BROKER CUTS</span>
            </span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#1BA9B5]" />
              <span className="font-mono text-[11px] text-[#0D9488] dark:text-[#2DD4BF]">CLINICAL BED AUDITS</span>
            </span>
            <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">•</span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#9A1B8E]" />
              <span className="font-mono text-[11px] text-[#9333EA] dark:text-[#C084FC]">NMC GAZETTE 2021</span>
            </span>
            <span className="text-slate-300 dark:text-slate-600 hidden md:inline">•</span>
            <span className="flex items-center gap-1.5 hidden md:flex">
              <span className="h-2 w-2 rounded-full bg-[#2D3A9E]" />
              <span className="font-mono text-[11px] text-[#2563EB] dark:text-[#60A5FA]">1:1 LEGAL ADVISORY</span>
            </span>
          </div>
        </div>

        {/* Brand Headline with Bold Authority & Organic Optical Halo (Zero Artificial Boxes) */}
        <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-5 mb-10 sm:mb-12">
          <h1 className="serif-display text-hero font-bold tracking-tight text-slate-950 dark:text-white leading-[1.08] [text-shadow:_0_0_16px_rgba(255,255,255,0.98),_0_0_32px_rgba(255,255,255,0.92),_0_0_48px_rgba(255,255,255,0.85)] dark:[text-shadow:_0_0_16px_rgba(6,9,19,0.98),_0_0_32px_rgba(6,9,19,0.92),_0_0_48px_rgba(6,9,19,0.85)]">
            The independent advisory Indian families trust for{' '}
            <span className="relative inline-block serif-italic text-primary font-bold">
              medical admissions.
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
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-900 dark:text-blue-100 max-w-2xl mx-auto leading-relaxed font-semibold [text-shadow:_0_0_14px_rgba(255,255,255,0.98),_0_0_28px_rgba(255,255,255,0.9)] dark:[text-shadow:_0_0_14px_rgba(6,9,19,0.98),_0_0_28px_rgba(6,9,19,0.9)]">
            Zero broker commissions. Zero fabricated seat allotments. Audited state fee circulars, real hospital bed counts, and honest dated currency benchmarks.
          </p>

          {/* Quick Action Pill Buttons */}
          <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleConsultation}
              className="inline-flex items-center gap-2 rounded-xl bg-primary text-white font-semibold text-xs sm:text-sm py-2.5 px-5 shadow-lg shadow-primary/25 hover:bg-primary-dark transition-all duration-150 transform hover:-translate-y-0.5"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book 1:1 Confidential Counseling</span>
            </button>
            <a
              href="#pathways-overview"
              className="inline-flex items-center gap-2 rounded-xl bg-white/90 dark:bg-slate-800/90 text-navy dark:text-white font-semibold text-xs sm:text-sm py-2.5 px-5 border border-slate-200/90 dark:border-white/10 hover:bg-white dark:hover:bg-slate-700 transition-all duration-150 shadow-sm"
            >
              <Layers className="w-4 h-4 text-primary" />
              <span>Explore The Two Gateways</span>
            </a>
          </div>
        </div>

        {/* ============================================================== */}
        {/* THE DUAL GATEWAY SHOWCASE: ARCHITECTURAL EDITORIAL PORTALS     */}
        {/* ============================================================== */}
        <div id="pathways-overview" className="max-w-6xl mx-auto pt-2 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {/* ============================================================== */}
            {/* GATEWAY A: MBBS IN INDIA                                       */}
            {/* ============================================================== */}
            <div className="group relative rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-white/10 p-6 sm:p-7 shadow-xl hover:shadow-2xl hover:border-[#FDBA12]/80 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              {/* Subtle brand color glow */}
              <div className="absolute -right-20 -top-20 w-48 h-48 rounded-full bg-[#FDBA12]/15 blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />

              <div className="space-y-5 relative z-10">
                {/* Top Header Pill Row */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase bg-[#FDBA12]/15 text-[#D97706] dark:text-[#FBBF24] border border-[#FDBA12]/30">
                    <Compass className="w-3.5 h-3.5" />
                    NATIONAL ADMISSIONS PORTAL
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-slate-400">
                    706 Medical Colleges Mapped
                  </span>
                </div>

                {/* CINEMATIC EDITORIAL VISUAL FRAME (Clean, High-Resolution, No Awkward 3D Blobs) */}
                <div className="relative rounded-2xl overflow-hidden h-[190px] w-full border border-slate-200/80 dark:border-white/10 bg-slate-950 shadow-inner">
                  {/* High-Resolution Medical Simulation & Clinical Training Photo */}
                  <img
                    src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80"
                    alt="Indian medical student clinical training"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                  />
                  {/* Subtle dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* Overlaid India Medical Corridor Radar HUD */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-white/90">
                    <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-1.5 font-bold">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      MCC & State DME 85% Centralized
                    </span>
                    <span className="bg-[#FDBA12]/25 text-[#FDBA12] border border-[#FDBA12]/40 px-2 py-0.5 rounded-md font-bold">
                      {activeQuota.badge}
                    </span>
                  </div>

                  {/* Bottom HUD Banner with Active State Cluster */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15 max-w-[85%]">
                      <span className="text-[10px] text-slate-400 font-mono block">Active Cluster:</span>
                      <span className="text-xs font-bold truncate block text-slate-100">
                        {activeQuota.hub}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/20 px-2 py-1 rounded-lg border border-emerald-500/30 font-bold shrink-0">
                      100% REGULATED
                    </span>
                  </div>
                </div>

                {/* Title & Concise Tagline */}
                <div>
                  <h3 className="text-2xl font-extrabold text-navy dark:text-white tracking-tight group-hover:text-primary transition-colors">
                    MBBS in India
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    MCC 15% All India Quota &bull; 85% State Domicile &bull; Audited Fee Regulatory Notifications
                  </p>
                </div>

                {/* TACTILE SEGMENTED QUOTA SWITCHER (Clean, Crisp Typography, Zero Layout Shift) */}
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/90 dark:border-white/10 p-3.5 space-y-3">
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-200/60 dark:bg-slate-900 border border-slate-200/80 dark:border-white/5">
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

                  {/* Clean 2-Column Telemetry */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-0.5">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        Audited Tuition
                      </span>
                      <span className="text-sm font-mono font-bold text-navy dark:text-white block">
                        {activeQuota.tuition}{' '}
                        <span className="text-xs font-normal text-slate-400">{activeQuota.period}</span>
                      </span>
                    </div>

                    <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-0.5">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        Mandatory Bond
                      </span>
                      <span className="text-sm font-mono font-bold text-amber-600 dark:text-amber-400 block truncate">
                        {activeQuota.bond}
                      </span>
                    </div>
                  </div>

                  {/* Micro Regulatory Footnote */}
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
                  className="w-full inline-flex items-center justify-between rounded-xl bg-navy dark:bg-slate-800 text-white font-semibold text-xs sm:text-sm py-3.5 px-5 group-hover:bg-primary transition-all duration-200 shadow-md"
                >
                  <span>Explore MBBS in India (3D Topographic Map)</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* ============================================================== */}
            {/* GATEWAY B: MBBS ABROAD                                         */}
            {/* ============================================================== */}
            <div className="group relative rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-white/10 p-6 sm:p-7 shadow-xl hover:shadow-2xl hover:border-[#1BA9B5]/80 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              {/* Subtle brand color glow */}
              <div className="absolute -right-20 -top-20 w-48 h-48 rounded-full bg-[#1BA9B5]/15 blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />

              <div className="space-y-5 relative z-10">
                {/* Top Header Pill Row */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase bg-[#1BA9B5]/15 text-[#0D9488] dark:text-[#2DD4BF] border border-[#1BA9B5]/30">
                    <Globe2 className="w-3.5 h-3.5" />
                    GLOBAL ACCREDITED PORTAL
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-slate-400">
                    NMC 2021 Gazette Compliant
                  </span>
                </div>

                {/* CINEMATIC EDITORIAL VISUAL FRAME (Clean, High-Resolution, No Awkward 3D Blobs) */}
                <div className="relative rounded-2xl overflow-hidden h-[190px] w-full border border-slate-200/80 dark:border-white/10 bg-slate-950 shadow-inner">
                  {/* High-Resolution International Medical University Campus Photo */}
                  <img
                    src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80"
                    alt="International medical university campus"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* Overlaid Global Corridor HUD */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-white/90">
                    <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-1.5 font-bold">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
                      54 Mo English + 12 Mo Hospital
                    </span>
                    <span className="bg-[#1BA9B5]/25 text-[#2DD4BF] border border-[#1BA9B5]/40 px-2 py-0.5 rounded-md font-bold">
                      {activeAbroad.code} CORRIDOR
                    </span>
                  </div>

                  {/* Bottom HUD Banner with Active Destination & Flight */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15 max-w-[85%]">
                      <span className="text-[10px] text-slate-400 font-mono block">Primary National Hub:</span>
                      <span className="text-xs font-bold truncate block text-slate-100">
                        {activeAbroad.hub}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-[#FDBA12] bg-[#FDBA12]/20 px-2 py-1 rounded-lg border border-[#FDBA12]/30 font-bold shrink-0">
                      {activeAbroad.flight}
                    </span>
                  </div>
                </div>

                {/* Title & Concise Tagline */}
                <div>
                  <h3 className="text-2xl font-extrabold text-navy dark:text-white tracking-tight group-hover:text-[#1BA9B5] transition-colors">
                    MBBS Abroad
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Strict NMC 2021 Gazette Verification &bull; 100% English Medium &bull; Dated INR Ledgers
                  </p>
                </div>

                {/* TACTILE COUNTRY PILL SWITCHER (Fixed double code bug: Clean text pills) */}
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/90 dark:border-white/10 p-3.5 space-y-3">
                  <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-slate-200/60 dark:bg-slate-900 border border-slate-200/80 dark:border-white/5">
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

                  {/* Clean 2-Column Telemetry */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-0.5">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        Annual Tuition
                      </span>
                      <span className="text-sm font-mono font-bold text-navy dark:text-white block">
                        {activeAbroad.tuition}{' '}
                        <span className="text-xs font-normal text-slate-400">({activeAbroad.usd})</span>
                      </span>
                    </div>

                    <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200/70 dark:border-white/5 space-y-0.5">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        Clinical Bed Hub
                      </span>
                      <span className="text-sm font-mono font-bold text-teal-600 dark:text-teal-400 block truncate">
                        {activeAbroad.beds}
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
                  className="w-full inline-flex items-center justify-between rounded-xl bg-navy dark:bg-slate-800 text-white font-semibold text-xs sm:text-sm py-3.5 px-5 group-hover:bg-[#1BA9B5] transition-all duration-200 shadow-md"
                >
                  <span>Explore MBBS Abroad (3D Global Earth)</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Regulatory Accreditation Strip */}
        <div className="max-w-5xl mx-auto pt-6 border-t border-slate-200/60 dark:border-white/10 text-center">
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
