'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Compass, Globe, Sparkles, ShieldCheck, CheckCircle2, ArrowRight, PhoneCall } from 'lucide-react';
import MedicalGlobe3D, { FocusDestination, DESTINATIONS } from '@/components/three/MedicalGlobe3D';
import { useTheme } from '@/components/theme/ThemeContext';

export default function Hero({ onOpenConsultation }: { onOpenConsultation?: () => void }) {
  const [activeDestinationId, setActiveDestinationId] = useState<string>('india');
  const [scrollY, setScrollY] = useState(0);
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleFocusCountry = (event: Event) => {
      const destinationId = (event as CustomEvent<{ id?: string } | string>).detail;
      const id = typeof destinationId === 'string' ? destinationId : destinationId?.id;
      if (id && DESTINATIONS.some((destination) => destination.id === id)) {
        setActiveDestinationId(id);
        document.getElementById('destination-globe')?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    };

    window.addEventListener('mmg-focus-country', handleFocusCountry);
    return () => window.removeEventListener('mmg-focus-country', handleFocusCountry);
  }, []);

  const handleConsultation = () => {
    if (onOpenConsultation) {
      onOpenConsultation();
    } else if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('mmg-open-consultation'));
    }
  };

  const handleFocusIndia = () => {
    setActiveDestinationId('india');
  };

  const handleFocusAbroad = () => {
    setActiveDestinationId((prev) => (prev === 'india' ? 'kazakhstan' : prev));
  };

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(145deg,#FFFFFF_0%,#F1F5FF_55%,#EAF9F8_100%)] text-navy transition-colors duration-300 pt-8 pb-12 md:pt-10 md:pb-16 dark:bg-[linear-gradient(145deg,#0B1120_0%,#111C32_70%,#0B1120_100%)]">
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#16A6B2]/10 blur-3xl pointer-events-none" />
      <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#8E168A]/10 blur-3xl pointer-events-none" />
      <div className="absolute left-[46%] top-12 h-24 w-24 rounded-full bg-[#FFC107]/15 blur-2xl pointer-events-none" />

      {/* Top Header & Core Promise Headline */}
      <div className="container mx-auto px-4 sm:px-6 relative z-20 mb-4">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          {/* Trust Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white/85 dark:bg-[#070e1e]/90 dark:border-[#2A4C73] px-4 py-2 text-xs font-semibold text-navy dark:text-blue-100 shadow-soft-md backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="tracking-wide">NEET 2026 Strategic Guidance</span>
            <span className="text-navy-muted/40 dark:text-blue-400/40">•</span>
            <span className="text-primary font-bold">100% Audited Regulatory Fees</span>
          </div>

          {/* Promise headline uses the centralized Cormorant Garamond editorial type */}
          <h1 className="serif-display text-hero font-normal tracking-tight text-navy dark:text-white">
            Understand your MBBS options{' '}
            <span className="block mt-1 sm:mt-2">
              and decide your{' '}
              <span className="relative inline-block serif-italic text-primary font-normal">
                next step.
                {/* Hand-drawn SVG underline in signature cohesive blue */}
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

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-navy-muted dark:text-blue-100/80 max-w-2xl mx-auto leading-relaxed font-normal">
            No sales pitches, no fabricated seat allotments. We decode government fees, NMC regulations, and seat realities so Indian families can plan with peace of mind.
          </p>

          {/* Interactive Journey Mode Buttons (Triggers Automatic System Rotation & Highlight) */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={handleFocusIndia}
              className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold transition-all active:scale-95 ${
                activeDestinationId === 'india'
                  ? 'btn-signal shadow-signal-glow font-bold scale-105'
                  : 'bg-white hover:bg-tint-subtle text-navy border border-hairline shadow-soft-sm dark:bg-[#081226]/90 dark:hover:bg-[#102142] dark:text-white dark:border-blue-800/60'
              }`}
            >
              <Compass className="h-4 w-4" />
              <span>Explore MBBS in India</span>
              {activeDestinationId === 'india' && (
                <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full font-bold">In Focus</span>
              )}
            </button>

            <button
              onClick={handleFocusAbroad}
              className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold transition-all active:scale-95 ${
                activeDestinationId !== 'india'
                  ? 'btn-signal shadow-signal-glow font-bold scale-105'
                  : 'bg-white hover:bg-tint-subtle text-navy border border-hairline shadow-soft-sm dark:bg-[#081226]/90 dark:hover:bg-[#102142] dark:text-white dark:border-blue-800/60'
              }`}
            >
              <Globe className="h-4 w-4" />
              <span>Explore MBBS Abroad</span>
              {activeDestinationId !== 'india' && (
                <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full font-bold">In Focus</span>
              )}
            </button>

            <button
              onClick={handleConsultation}
              className="btn-signal inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold shadow-soft-md hover:shadow-signal-glow transition-all active:scale-95"
            >
              <PhoneCall className="h-4 w-4 text-white" />
              <span>Get MMG Guidance</span>
            </button>
          </div>
        </div>
      </div>

      {/* The Hero Centerpiece: Immersive 3D Earth (Top half on load -> Full Earth on scroll) */}
      <div id="destination-globe" className="relative w-full z-10 -mt-10 sm:-mt-12 md:-mt-14">
        <MedicalGlobe3D
          activeDestinationId={activeDestinationId}
          onDestinationChange={(dest) => setActiveDestinationId(dest.id)}
          scrollY={scrollY}
          theme={theme}
        />
      </div>

      {/* Seamless Transition into Comparison Preview beneath */}
      <div className="container mx-auto px-4 sm:px-6 relative z-20 mt-6">
        <div className="max-w-5xl mx-auto rounded-3xl border border-hairline dark:border-blue-900/60 bg-white/95 dark:bg-[#060c1d]/95 p-6 sm:p-8 shadow-soft-xl relative overflow-hidden backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-6 border-b border-hairline dark:border-blue-900/60">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  Side-by-Side Clarity
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                  Audited Document
                </span>
              </div>
              <h3 className="serif-display text-card-title font-normal text-navy dark:text-white mt-1">
                India vs Abroad: Financial & Career Reality
              </h3>
            </div>

            <Link
              href="/compare"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
            >
              <span>Launch Full Side-by-Side Table</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            {/* India Card Preview */}
            <div
              onClick={handleFocusIndia}
              className={`rounded-2xl border p-5 space-y-3 cursor-pointer transition-all ${
                activeDestinationId === 'india'
                  ? 'border-primary bg-primary/5 dark:bg-primary/10 shadow-soft-sm'
                  : 'border-hairline bg-tint-subtle/50 hover:bg-tint-subtle dark:border-blue-900/60 dark:bg-[#030712]/60 dark:hover:bg-[#030712]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wide text-primary">
                  India (State & AIQ Quotas)
                </span>
                <span className="text-[11px] font-medium text-navy-muted dark:text-blue-200">NMC / KEA / DGME</span>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-sans text-navy dark:text-white">
                  ₹13,610 <span className="text-xs font-sans text-navy-muted dark:text-blue-200">Govt</span> / ₹10.9L{' '}
                  <span className="text-xs font-sans text-navy-muted dark:text-blue-200">Pvt/yr</span>
                </div>
                <p className="text-xs text-navy-muted dark:text-blue-100/80">
                  Regulated state fee circulars with mandatory service bond audits (1–5 yrs).
                </p>
              </div>
              <ul className="text-xs space-y-1.5 text-navy dark:text-blue-100/90 pt-2 border-t border-hairline dark:border-blue-900/60">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>85% State Quota vs 15% AIQ Category Breakdown</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Clinical exposure: 750 – 1,850 attached teaching beds</span>
                </li>
              </ul>
            </div>

            {/* Abroad Card Preview */}
            <div
              onClick={handleFocusAbroad}
              className={`rounded-2xl border p-5 space-y-3 cursor-pointer transition-all ${
                activeDestinationId !== 'india'
                  ? 'border-primary bg-primary/5 dark:bg-primary/10 shadow-soft-sm'
                  : 'border-hairline bg-tint-subtle/50 hover:bg-tint-subtle dark:border-blue-900/60 dark:bg-[#030712]/60 dark:hover:bg-[#030712]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wide text-primary">
                  MBBS Abroad (NMC 2021 Gazette)
                </span>
                <span className="text-[11px] font-medium text-navy-muted dark:text-blue-200">WHO / WFME Compliant</span>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-sans text-navy dark:text-white">
                  $3,800 – $5,500{' '}
                  <span className="text-xs font-sans text-navy-muted dark:text-blue-200">/yr (₹3.2L – ₹4.6L)</span>
                </div>
                <p className="text-xs text-navy-muted dark:text-blue-100/80">
                  Transparent total packages in original currency + dated INR benchmarks.
                </p>
              </div>
              <ul className="text-xs space-y-1.5 text-navy dark:text-blue-100/90 pt-2 border-t border-hairline dark:border-blue-900/60">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>54-Month English course + 12-month internship verification</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Campus Indian mess, heated hostels & direct flights</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-hairline dark:border-blue-900/60 flex items-center justify-between text-xs text-navy-muted dark:text-blue-200/80">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>All figures backed by gazette notifications & verifiable official documents.</span>
            </span>
            <span className="text-[11px] text-navy-muted/70 dark:text-blue-300/70 hidden sm:inline">
              Audited as of Feb 2026
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
