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

export default function BrandDnaBento() {
  const [activeTab, setActiveTab] = useState<'fee' | 'bed' | 'broker' | 'gazette'>('fee');

  return (
    <section className="py-14 sm:py-20 bg-transparent dark:bg-transparent text-navy dark:text-white transition-colors duration-300 relative overflow-hidden border-t border-slate-200/40 dark:border-white/5">
      {/* Subtle ambient light mesh with the 4 brand colors */}
      <div className="absolute left-10 top-20 w-80 h-80 rounded-full bg-[#FDBA12]/8 blur-3xl pointer-events-none" />
      <div className="absolute right-10 top-40 w-80 h-80 rounded-full bg-[#1BA9B5]/8 blur-3xl pointer-events-none" />
      <div className="absolute left-1/3 bottom-10 w-80 h-80 rounded-full bg-[#2D3A9E]/8 blur-3xl pointer-events-none" />
      <div className="absolute right-1/4 bottom-20 w-80 h-80 rounded-full bg-[#9A1B8E]/8 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 dark:bg-slate-900 px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-wider text-primary border border-slate-200 dark:border-white/10">
            <span>[ // 01 · OUR FOUR CONSTITUTIONAL PILLARS ]</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy dark:text-white leading-[1.12]">
            Evidence over sales pitches. Built on four truths.
          </h2>

          <p className="text-sm sm:text-base text-navy-muted dark:text-slate-300 font-normal">
            Every recommendation is audited against official fee gazettes, clinical bed occupancy, and NMC statutes.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* TOP MASTER CARD: PRISMATIC 4-COLOR CONVERGENCE */}
          <div className="md:col-span-12 group relative rounded-3xl bg-gradient-to-r from-slate-900 via-[#0B1528] to-[#160D24] text-white p-6 sm:p-8 border border-slate-800 shadow-xl overflow-hidden">
            <div
              className="absolute -top-32 -right-20 w-[550px] h-[320px] rounded-full blur-3xl opacity-35 pointer-events-none transition-all duration-700 group-hover:opacity-50"
              style={{
                background:
                  'radial-gradient(circle at 20% 50%, #FDBA12 0%, #1BA9B5 35%, #2D3A9E 65%, #9A1B8E 100%)',
              }}
            />

            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
                backgroundSize: '16px 16px',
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
                  Click any quadrant below to inspect our audited regulatory parameters.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setActiveTab('fee')}
                  className={`px-3 py-1.5 rounded-xl border transition-all ${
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
                  className={`px-3 py-1.5 rounded-xl border transition-all ${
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
                  className={`px-3 py-1.5 rounded-xl border transition-all ${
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
                  className={`px-3 py-1.5 rounded-xl border transition-all ${
                    activeTab === 'gazette'
                      ? 'bg-[#9A1B8E]/25 text-[#E879F9] border-[#9A1B8E]'
                      : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:text-white'
                  }`}
                >
                  🟣 04 · NMC GAZETTE
                </button>
              </div>
            </div>
          </div>

          {/* CARD 1: SOLAR GOLD (#FDBA12) - AUDITED FEE INVOICE SNIPPET */}
          <div
            className={`md:col-span-7 group relative rounded-3xl bg-gradient-to-br from-white to-amber-50/40 dark:from-slate-900/90 dark:to-[#171206]/80 border p-6 sm:p-7 shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden ${
              activeTab === 'fee' ? 'border-[#FDBA12] ring-2 ring-[#FDBA12]/30' : 'border-slate-200/90 dark:border-white/10'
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
              <div className="rounded-2xl bg-white/90 dark:bg-slate-950/80 border border-slate-200 dark:border-white/10 p-3.5 space-y-2.5 text-xs font-mono shadow-sm">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800 text-[11px]">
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
                  <div className="flex justify-between items-center text-rose-600 dark:text-rose-400 font-bold line-through pt-1 border-t border-slate-200 dark:border-slate-800/80">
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
          </div>

          {/* CARD 2: MEDICAL TEAL (#1BA9B5) - CLINICAL BED SCANNER WITH SURGICAL WARD PHOTO */}
          <div
            className={`md:col-span-5 group relative rounded-3xl bg-gradient-to-br from-white to-teal-50/40 dark:from-slate-900/90 dark:to-[#041517]/80 border p-6 sm:p-7 shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden ${
              activeTab === 'bed' ? 'border-[#1BA9B5] ring-2 ring-[#1BA9B5]/30' : 'border-slate-200/90 dark:border-white/10'
            }`}
          >
            {/* Real Surgical Team Photo in Background */}
            <div className="absolute top-0 right-0 w-44 h-36 opacity-15 overflow-hidden pointer-events-none rounded-bl-3xl">
              <img
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=400&q=80"
                alt="Clinical ward"
                className="w-full h-full object-cover"
              />
            </div>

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
              <div className="rounded-2xl bg-white/90 dark:bg-slate-950/80 border border-slate-200 dark:border-white/10 p-3.5 space-y-2.5 text-xs font-mono shadow-sm">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-500 uppercase font-bold flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-[#1BA9B5]" />
                    Bed Occupancy Audit
                  </span>
                  <span className="text-emerald-500 font-bold">84% OCCUPIED</span>
                </div>

                <div className="space-y-1">
                  <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#1BA9B5] to-emerald-400 w-[84%]" />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>1,000 MMG Minimum</span>
                    <span className="text-white font-bold">1,450 Teaching Beds</span>
                  </div>
                </div>

                <div className="pt-1 border-t border-slate-200 dark:border-slate-800 text-[11px] space-y-1">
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
          </div>

          {/* CARD 3: ROYAL SAPPHIRE (#2D3A9E) - ZERO BROKERAGE VAULT */}
          <div
            className={`md:col-span-5 group relative rounded-3xl bg-gradient-to-br from-white to-blue-50/40 dark:from-slate-900/90 dark:to-[#091124]/80 border p-6 sm:p-7 shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden ${
              activeTab === 'broker' ? 'border-[#2D3A9E] ring-2 ring-[#2D3A9E]/30' : 'border-slate-200/90 dark:border-white/10'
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
              <div className="rounded-2xl bg-white/90 dark:bg-slate-950/80 border border-slate-200 dark:border-white/10 p-3.5 space-y-2 text-xs font-mono shadow-sm">
                <div className="flex items-center justify-between text-[11px] pb-1.5 border-b border-slate-200 dark:border-slate-800">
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
          </div>

          {/* CARD 4: AMETHYST MAGENTA (#9A1B8E) - NMC GAZETTE SCANNER WITH LAB PHOTO */}
          <div
            className={`md:col-span-7 group relative rounded-3xl bg-gradient-to-br from-white to-purple-50/40 dark:from-slate-900/90 dark:to-[#170515]/80 border p-6 sm:p-7 shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden ${
              activeTab === 'gazette' ? 'border-[#9A1B8E] ring-2 ring-[#9A1B8E]/30' : 'border-slate-200/90 dark:border-white/10'
            }`}
          >
            {/* Real Medical Students Photo in Background */}
            <div className="absolute top-0 right-0 w-44 h-36 opacity-15 overflow-hidden pointer-events-none rounded-bl-3xl">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400&q=80"
                alt="Medical students"
                className="w-full h-full object-cover"
              />
            </div>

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
                <div className="bg-white/90 dark:bg-slate-950/80 p-3 rounded-2xl border border-slate-200 dark:border-white/10 space-y-1">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Coursework</span>
                  <span className="font-bold text-navy dark:text-white block text-sm">54 Months</span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block">✓ 100% English Medium</span>
                </div>

                <div className="bg-white/90 dark:bg-slate-950/80 p-3 rounded-2xl border border-slate-200 dark:border-white/10 space-y-1">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Internship</span>
                  <span className="font-bold text-navy dark:text-white block text-sm">12 Months</span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block">✓ Same Hospital Hub</span>
                </div>

                <div className="bg-white/90 dark:bg-slate-950/80 p-3 rounded-2xl border border-slate-200 dark:border-white/10 space-y-1">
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
          </div>
        </div>
      </div>
    </section>
  );
}
