'use client';

import React, { useState } from 'react';
import {
  FileCheck,
  Building2,
  ShieldAlert,
  GraduationCap,
  CheckCircle2,
  Lock,
  Activity,
  Receipt,
  FileText,
  BadgeCheck,
  Ban,
  Check,
} from 'lucide-react';
import FrostedCard from '@/components/ui/FrostedCard';

export default function BrandDnaBento() {
  const [activeTab, setActiveTab] = useState<'fee' | 'bed' | 'broker' | 'gazette'>('fee');

  return (
    <section className="py-20 sm:py-28 bg-transparent text-navy dark:text-white transition-colors duration-300 relative overflow-hidden border-t border-slate-200/40 dark:border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ASYMMETRICAL EDITORIAL SECTION HEADER (Tempo Reference Style) */}
        <div className="max-w-6xl mx-auto mb-14 sm:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy dark:text-white leading-[1.12]">
                Evidence over sales pitches. Built on{' '}
                <span className="relative inline-flex items-center px-2.5 sm:px-3.5 py-0.5 my-0.5 rounded-md sm:rounded-lg border-[2px] border-[#D97706] dark:border-[#FBBF24] bg-amber-100/90 dark:bg-[#FBBF24]/15 text-navy dark:text-white shadow-[0_3px_12px_rgba(217,119,6,0.20),_0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_0_26px_rgba(251,191,36,0.32)]">
                  four truths.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                Every recommendation is audited against official state fee gazettes, verified hospital bed occupancy, and mandatory NMC licensure statutes.
              </p>
            </div>
          </div>
        </div>

        {/* Master Bento Grid with Frosted Glass Panels */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* TOP MASTER CARD: PRISMATIC 4-COLOR CONVERGENCE */}
          <FrostedCard variant="dark" className="md:col-span-12 p-6 sm:p-8">
            <div
              className="absolute -top-32 -right-20 w-[550px] h-[320px] rounded-full blur-3xl opacity-35 pointer-events-none transition-all duration-700 group-hover:opacity-50"
              style={{
                background:
                  'radial-gradient(circle at 20% 50%, #FDBA12 0%, #1BA9B5 35%, #2D3A9E 65%, #9A1B8E 100%)',
              }}
            />

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs text-[#FDBA12] font-bold">
                  <span>RENDER: 4-QUADRANT CONSTITUTIONAL EMBLEM</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Zero False Promises. Four Non-Negotiable Audits.
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Select any constitutional quadrant below to review our verified compliance parameters.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setActiveTab('fee')}
                  className={`px-3 py-1.5 rounded-full border transition-all ${
                    activeTab === 'fee'
                      ? 'bg-[#FDBA12]/20 text-[#FDBA12] border-[#FDBA12]'
                      : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:text-white'
                  }`}
                >
                  🟡 01 · FEE INTEGRITY
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('bed')}
                  className={`px-3 py-1.5 rounded-full border transition-all ${
                    activeTab === 'bed'
                      ? 'bg-[#1BA9B5]/20 text-[#2DD4BF] border-[#1BA9B5]'
                      : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:text-white'
                  }`}
                >
                  🔵 02 · 1,000+ BEDS
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('broker')}
                  className={`px-3 py-1.5 rounded-full border transition-all ${
                    activeTab === 'broker'
                      ? 'bg-[#2D3A9E]/30 text-[#93C5FD] border-[#2D3A9E]'
                      : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:text-white'
                  }`}
                >
                  🔷 03 · ZERO BROKERS
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('gazette')}
                  className={`px-3 py-1.5 rounded-full border transition-all ${
                    activeTab === 'gazette'
                      ? 'bg-[#9A1B8E]/25 text-[#E879F9] border-[#9A1B8E]'
                      : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:text-white'
                  }`}
                >
                  🟣 04 · NMC GAZETTE
                </button>
              </div>
            </div>
          </FrostedCard>

          {/* CARD 1: SOLAR GOLD (#FDBA12) - AUDITED FEE INVOICE SNIPPET */}
          <FrostedCard
            variant="tint-gold"
            className={`md:col-span-7 p-6 sm:p-7 flex flex-col justify-between ${
              activeTab === 'fee' ? 'ring-2 ring-[#FDBA12]/50' : ''
            }`}
          >
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-10 w-10 rounded-xl bg-[#FDBA12]/20 border border-[#FDBA12]/40 flex items-center justify-center text-[#D97706] dark:text-[#FBBF24]">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-bold text-[#D97706] dark:text-[#FBBF24] uppercase tracking-wider block">
                      PILLAR 01 &bull; FEE TRANSPARENCY
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-navy dark:text-white">
                      100% Audited Regulatory Ledgers
                    </h3>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  FRC VERIFIED
                </span>
              </div>

              {/* TACTILE MINI-WIDGET: Audited Fee Invoice / Receipt Preview */}
              <div className="rounded-2xl backdrop-blur-md bg-white/70 dark:bg-slate-950/70 border border-slate-200/80 dark:border-white/10 p-4 space-y-2.5 text-xs font-mono shadow-sm">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/80 dark:border-slate-800 text-[11px]">
                  <span className="text-slate-500 uppercase font-bold flex items-center gap-1.5">
                    <Receipt className="w-3.5 h-3.5 text-[#FDBA12]" />
                    Official Fee Schedule Sample
                  </span>
                  <span className="text-slate-400 text-[10px]">Doc: FRC/2025/KA-102</span>
                </div>

                <div className="space-y-1.5 text-[11px]">
                  <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                    <span className="text-slate-500">Karnataka Govt Quota:</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">₹13,610 / yr (Fixed)</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                    <span className="text-slate-500">KEA Private Merit Quota:</span>
                    <span className="font-bold text-navy dark:text-white">₹10,92,811 / yr (Ceiling)</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                    <span className="text-slate-500">Kazakhstan National Hub:</span>
                    <span className="font-bold text-navy dark:text-white">$4,200 / yr (₹3.55 Lakh)</span>
                  </div>
                  <div className="flex justify-between items-center text-rose-600 dark:text-rose-400 font-bold line-through pt-1 border-t border-slate-200/80 dark:border-slate-800/80">
                    <span>Broker Donation / DD:</span>
                    <span>₹15,00,000 (BLOCKED BY MMG)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>Dated currency exchange benchmarks</span>
              <span className="text-[#D97706] dark:text-[#FBBF24] font-bold">ZERO SURPRISE COSTS</span>
            </div>
          </FrostedCard>

          {/* CARD 2: MEDICAL TEAL (#1BA9B5) - CLINICAL BED SCANNER */}
          <FrostedCard
            variant="tint-teal"
            className={`md:col-span-5 p-6 sm:p-7 flex flex-col justify-between ${
              activeTab === 'bed' ? 'ring-2 ring-[#1BA9B5]/50' : ''
            }`}
          >
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-10 w-10 rounded-xl bg-[#1BA9B5]/20 border border-[#1BA9B5]/40 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF]">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-bold text-[#0D9488] dark:text-[#2DD4BF] uppercase tracking-wider block">
                      PILLAR 02 &bull; CLINICAL DEPTH
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-navy dark:text-white">
                      Hospital Beds & OPD
                    </h3>
                  </div>
                </div>
              </div>

              {/* TACTILE MINI-WIDGET: Hospital Infrastructure Telemetry Meter */}
              <div className="rounded-2xl backdrop-blur-md bg-white/70 dark:bg-slate-950/70 border border-slate-200/80 dark:border-white/10 p-4 space-y-2.5 text-xs font-mono shadow-sm">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-500 uppercase font-bold flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-[#1BA9B5]" />
                    Bed Occupancy Audit
                  </span>
                  <span className="text-emerald-500 font-bold">84% OCCUPIED</span>
                </div>

                <div className="space-y-1">
                  <div className="h-2 w-full bg-slate-200/80 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#1BA9B5] to-emerald-400 w-[84%]" />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>1,000 MMG Minimum</span>
                    <span className="text-navy dark:text-white font-bold">1,450 Teaching Beds</span>
                  </div>
                </div>

                <div className="pt-1.5 border-t border-slate-200/80 dark:border-slate-800 text-[11px] space-y-1">
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span className="text-slate-500">Daily OPD Flow:</span>
                    <span className="font-bold text-navy dark:text-white">3,200+ Patients / day</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span className="text-slate-500">Emergency Casualty:</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">24/7 Active Wards</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>Zero standalone commercial clinics</span>
              <span className="text-[#0D9488] dark:text-[#2DD4BF] font-bold">MANDATORY ROTATIONS</span>
            </div>
          </FrostedCard>

          {/* CARD 3: ROYAL SAPPHIRE (#2D3A9E) - ZERO BROKERAGE VAULT */}
          <FrostedCard
            variant="tint-blue"
            className={`md:col-span-5 p-6 sm:p-7 flex flex-col justify-between ${
              activeTab === 'broker' ? 'ring-2 ring-[#2D3A9E]/50' : ''
            }`}
          >
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-10 w-10 rounded-xl bg-[#2D3A9E]/20 border border-[#2D3A9E]/40 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA]">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-bold text-[#2563EB] dark:text-[#60A5FA] uppercase tracking-wider block">
                      PILLAR 03 &bull; LEGAL INTEGRITY
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-navy dark:text-white">
                      Zero-Broker Independence
                    </h3>
                  </div>
                </div>
              </div>

              {/* TACTILE MINI-WIDGET: Security & Privacy Vault */}
              <div className="rounded-2xl backdrop-blur-md bg-white/70 dark:bg-slate-950/70 border border-slate-200/80 dark:border-white/10 p-4 space-y-2 text-xs font-mono shadow-sm">
                <div className="flex items-center justify-between text-[11px] pb-1.5 border-b border-slate-200/80 dark:border-slate-800">
                  <span className="text-slate-500 uppercase font-bold flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#2563EB]" />
                    Family Data Security
                  </span>
                  <span className="text-emerald-500 font-bold">VAULT LOCKED</span>
                </div>

                <div className="space-y-1.5 text-[11px]">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>Direct Senior Counselor Assignment</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>Zero Commissions from Colleges</span>
                  </div>
                  <div className="flex items-center gap-2 text-rose-500 font-bold">
                    <Ban className="w-3.5 h-3.5 shrink-0" />
                    <span>Third-Party Lead Resale: BLOCKED</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>Student-protected & parent-funded</span>
              <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold">1:1 ADVISORY</span>
            </div>
          </FrostedCard>

          {/* CARD 4: AMETHYST MAGENTA (#9A1B8E) - NMC GAZETTE SCANNER */}
          <FrostedCard
            variant="tint-purple"
            className={`md:col-span-7 p-6 sm:p-7 flex flex-col justify-between ${
              activeTab === 'gazette' ? 'ring-2 ring-[#9A1B8E]/50' : ''
            }`}
          >
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-10 w-10 rounded-xl bg-[#9A1B8E]/20 border border-[#9A1B8E]/40 flex items-center justify-center text-[#9333EA] dark:text-[#C084FC]">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-bold text-[#9333EA] dark:text-[#C084FC] uppercase tracking-wider block">
                      PILLAR 04 &bull; NMC GAZETTE COMPLIANCE
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-navy dark:text-white">
                      NMC FMGL 2021 Licensure Audit
                    </h3>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#9333EA] dark:text-[#C084FC] font-bold bg-[#9A1B8E]/15 px-2.5 py-1 rounded-full border border-[#9A1B8E]/30">
                  NEXT ELIGIBLE
                </span>
              </div>

              {/* TACTILE MINI-WIDGET: 3-Point Statutory Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                <div className="backdrop-blur-md bg-white/70 dark:bg-slate-950/70 p-3.5 rounded-2xl border border-slate-200/80 dark:border-white/10 space-y-1">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Coursework</span>
                  <span className="font-bold text-navy dark:text-white block text-sm">54 Months</span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block">✓ 100% English Medium</span>
                </div>

                <div className="backdrop-blur-md bg-white/70 dark:bg-slate-950/70 p-3.5 rounded-2xl border border-slate-200/80 dark:border-white/10 space-y-1">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Internship</span>
                  <span className="font-bold text-navy dark:text-white block text-sm">12 Months</span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block">✓ Same Hospital Hub</span>
                </div>

                <div className="backdrop-blur-md bg-white/70 dark:bg-slate-950/70 p-3.5 rounded-2xl border border-slate-200/80 dark:border-white/10 space-y-1">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Practice Rights</span>
                  <span className="font-bold text-navy dark:text-white block text-sm">NEXT-1</span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block">✓ Unrestricted License</span>
                </div>
              </div>
            </div>

            <div className="pt-3 text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>Zero degree invalidation risk</span>
              <span className="text-[#9333EA] dark:text-[#C084FC] font-bold">GAZETTE 2021 AUDITED</span>
            </div>
          </FrostedCard>
        </div>
      </div>
    </section>
  );
}
