'use client';

import React from 'react';
import {
  UserCheck,
  Building,
  FileCheck2,
  PlaneTakeoff,
  ArrowRight,
  ShieldCheck,
  Activity,
  BadgeCheck,
} from 'lucide-react';
import FrostedCard from '@/components/ui/FrostedCard';

export default function InterconnectedJourney() {
  return (
    <section className="py-20 sm:py-28 bg-transparent text-navy dark:text-white transition-colors duration-300 relative overflow-hidden border-t border-slate-200/40 dark:border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ASYMMETRICAL EDITORIAL SECTION HEADER (Tempo Reference Style) */}
        <div className="max-w-6xl mx-auto mb-14 sm:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy dark:text-white leading-[1.12]">
                From NEET score to{' '}
                <span className="relative inline-flex items-center px-2.5 sm:px-3.5 py-0.5 my-0.5 rounded-md sm:rounded-lg border-[2px] border-[#D97706] dark:border-[#FBBF24] bg-amber-100/90 dark:bg-[#FBBF24]/15 text-navy dark:text-white shadow-[0_3px_12px_rgba(217,119,6,0.20),_0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_0_26px_rgba(251,191,36,0.32)]">
                  day-one campus arrival.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                A single, continuous advisory workflow with concrete regulatory milestones and legal verification at every step.
              </p>
              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                <span className="text-[#D97706] dark:text-[#FBBF24] font-bold">4 STAGES</span>
                <span>/</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">ZERO ADMISSION AGENTS</span>
              </div>
            </div>
          </div>
        </div>

        {/* The Pipeline Container */}
        <div className="max-w-5xl mx-auto relative">
          {/* Continuous vertical connecting pipe */}
          <div
            className="absolute left-[31px] sm:left-[39px] top-8 bottom-8 w-[3px] rounded-full hidden sm:block pointer-events-none"
            style={{
              background:
                'linear-gradient(to bottom, #FDBA12 0%, #1BA9B5 35%, #2D3A9E 70%, #9A1B8E 100%)',
            }}
          />

          <div className="space-y-6 sm:space-y-8">
            {/* ============================================================== */}
            {/* STAGE 01: AMBER (#FDBA12) - SCORE & DOMICILE TELEMETRY        */}
            {/* ============================================================== */}
            <div className="group relative flex flex-col sm:flex-row items-start gap-4 sm:gap-7">
              <div className="relative z-10 flex-shrink-0 flex items-center justify-center">
                <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-3xl backdrop-blur-2xl bg-white/80 dark:bg-slate-900/80 border-2 border-[#FDBA12]/40 shadow-lg flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
                  <div className="text-center relative z-10">
                    <UserCheck className="w-6 h-6 mx-auto text-[#D97706] dark:text-[#FBBF24]" />
                    <span className="font-mono text-[10px] font-bold block mt-0.5 text-slate-400">
                      01
                    </span>
                  </div>
                </div>
              </div>

              <FrostedCard variant="tint-gold" className="flex-1 w-full p-5 sm:p-6 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-200/60 dark:border-white/10">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#D97706] dark:text-[#FBBF24] uppercase">
                      PHASE 01 &bull; DIAGNOSTIC
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-navy dark:text-white mt-0.5">
                      NEET Score & Domicile Telemetry Audit
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    NO SALES PRESSURE
                  </span>
                </div>

                {/* Mini Scorecard Diagnostic Bento */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">NEET Scorecard</span>
                    <span className="font-bold text-navy dark:text-white text-xs">AIR 24,180 Audited</span>
                  </div>
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">Category Quota</span>
                    <span className="font-bold text-navy dark:text-white text-xs">OBC / EWS Verified</span>
                  </div>
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">Domicile 85%</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs">Karnataka / MH Active</span>
                  </div>
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">Family Budget</span>
                    <span className="font-bold text-navy dark:text-white text-xs">₹15L – ₹45L Parameter</span>
                  </div>
                </div>
              </FrostedCard>
            </div>

            {/* ============================================================== */}
            {/* STAGE 02: TEAL (#1BA9B5) - CLINICAL BED AUDIT                  */}
            {/* ============================================================== */}
            <div className="group relative flex flex-col sm:flex-row items-start gap-4 sm:gap-7">
              <div className="relative z-10 flex-shrink-0 flex items-center justify-center">
                <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-3xl backdrop-blur-2xl bg-white/80 dark:bg-slate-900/80 border-2 border-[#1BA9B5]/40 shadow-lg flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
                  <div className="text-center relative z-10">
                    <Building className="w-6 h-6 mx-auto text-[#0D9488] dark:text-[#2DD4BF]" />
                    <span className="font-mono text-[10px] font-bold block mt-0.5 text-slate-400">
                      02
                    </span>
                  </div>
                </div>
              </div>

              <FrostedCard variant="tint-teal" className="flex-1 w-full p-5 sm:p-6 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-200/60 dark:border-white/10">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#0D9488] dark:text-[#2DD4BF] uppercase">
                      PHASE 02 &bull; CAPACITY AUDIT
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-navy dark:text-white mt-0.5">
                      Attached Hospital Beds & OPD Inflow
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-teal-600 dark:text-teal-400 font-bold bg-teal-500/10 px-2.5 py-1 rounded-full border border-teal-500/20">
                    &gt;1,000 BEDS MANDATORY
                  </span>
                </div>

                {/* Hospital Inspection Telemetry Bento */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">Clinical Beds</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs">1,450 Beds Verified</span>
                  </div>
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">Average Occupancy</span>
                    <span className="font-bold text-navy dark:text-white text-xs">82% Patient Flow</span>
                  </div>
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">Casualty Rotation</span>
                    <span className="font-bold text-navy dark:text-white text-xs">24/7 OT Access</span>
                  </div>
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">NMC Gazette</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs">Physical English OK</span>
                  </div>
                </div>
              </FrostedCard>
            </div>

            {/* ============================================================== */}
            {/* STAGE 03: SAPPHIRE (#2D3A9E) - CHOICE FILLING & LEGAL DEFENSE  */}
            {/* ============================================================== */}
            <div className="group relative flex flex-col sm:flex-row items-start gap-4 sm:gap-7">
              <div className="relative z-10 flex-shrink-0 flex items-center justify-center">
                <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-3xl backdrop-blur-2xl bg-white/80 dark:bg-slate-900/80 border-2 border-[#2D3A9E]/40 shadow-lg flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
                  <div className="text-center relative z-10">
                    <FileCheck2 className="w-6 h-6 mx-auto text-[#2563EB] dark:text-[#60A5FA]" />
                    <span className="font-mono text-[10px] font-bold block mt-0.5 text-slate-400">
                      03
                    </span>
                  </div>
                </div>
              </div>

              <FrostedCard variant="tint-blue" className="flex-1 w-full p-5 sm:p-6 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-200/60 dark:border-white/10">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#2563EB] dark:text-[#60A5FA] uppercase">
                      PHASE 03 &bull; EXECUTION
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-navy dark:text-white mt-0.5">
                      Centralized Choice Locking & Legal Defense
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 font-bold bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                    ZERO BROKER DEMANDS
                  </span>
                </div>

                {/* Choice Locking & Fee Circular Verification Bento */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">MCC Choice Matrix</span>
                    <span className="font-bold text-navy dark:text-white text-xs">Round 1 Priority Locked</span>
                  </div>
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">Fee Clearance</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs">Official DD Ceded</span>
                  </div>
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">Apostille / Visa</span>
                    <span className="font-bold text-navy dark:text-white text-xs">MEA Attestation Done</span>
                  </div>
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">Hidden Charges</span>
                    <span className="font-bold text-rose-500 text-xs">₹0 Commercial Cuts</span>
                  </div>
                </div>
              </FrostedCard>
            </div>

            {/* ============================================================== */}
            {/* STAGE 04: MAGENTA (#9A1B8E) - NEXT LICENSURE & INDUCTION      */}
            {/* ============================================================== */}
            <div className="group relative flex flex-col sm:flex-row items-start gap-4 sm:gap-7">
              <div className="relative z-10 flex-shrink-0 flex items-center justify-center">
                <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-3xl backdrop-blur-2xl bg-white/80 dark:bg-slate-900/80 border-2 border-[#9A1B8E]/40 shadow-lg flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
                  <div className="text-center relative z-10">
                    <PlaneTakeoff className="w-6 h-6 mx-auto text-[#9333EA] dark:text-[#C084FC]" />
                    <span className="font-mono text-[10px] font-bold block mt-0.5 text-slate-400">
                      04
                    </span>
                  </div>
                </div>
              </div>

              <FrostedCard variant="tint-purple" className="flex-1 w-full p-5 sm:p-6 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-200/60 dark:border-white/10">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#9333EA] dark:text-[#C084FC] uppercase">
                      PHASE 04 &bull; RECOGNITION
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-navy dark:text-white mt-0.5">
                      NEXT-1 Licensure & Day-One Campus Arrival
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-[#9333EA] dark:text-[#C084FC] font-bold bg-[#9A1B8E]/15 px-2.5 py-1 rounded-full border border-[#9A1B8E]/30">
                    FMGL 2021 GUARANTEED
                  </span>
                </div>

                {/* On-ground campus and NEXT-1 tracking Bento */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">Campus Reception</span>
                    <span className="font-bold text-navy dark:text-white text-xs">Airport Escort & Hostel</span>
                  </div>
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">Indian Mess</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs">Veg / Non-Veg Active</span>
                  </div>
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">NEXT-1 Syllabus</span>
                    <span className="font-bold text-navy dark:text-white text-xs">Semester 1 Integration</span>
                  </div>
                  <div className="bg-white/70 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-white/5">
                    <span className="text-slate-400 text-[10px] block">Practice Rights</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs">India Practicing Permit</span>
                  </div>
                </div>
              </FrostedCard>
            </div>
          </div>
        </div>

        {/* Bottom CTA Card (Cirrus Frosted Glass Style) */}
        <div className="max-w-3xl mx-auto mt-12 sm:mt-16 text-center">
          <FrostedCard variant="elevated" className="p-6 sm:p-8 space-y-4">
            <h4 className="text-xl sm:text-2xl font-bold text-navy dark:text-white">
              Ready to review your NEET marks and family parameters?
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
              Book a confidential 1:1 strategy session with a dedicated MMG advisor. Zero spam, zero telecaller calls.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(new CustomEvent('mmg-open-consultation'));
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full bg-primary text-white font-bold text-xs sm:text-sm py-3 px-7 shadow-lg shadow-primary/25 hover:bg-primary-dark transition-all transform hover:-translate-y-0.5 active:scale-95"
              >
                <span>Book 1:1 Confidential Counseling</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </FrostedCard>
        </div>
      </div>
    </section>
  );
}
