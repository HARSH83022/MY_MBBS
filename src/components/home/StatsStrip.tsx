'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Globe2,
  Users,
  CheckCircle2,
  UserCheck,
  ShieldCheck,
  ArrowUpRight,
  Scale,
  Building2,
  FileText,
  BadgeCheck,
  Activity,
  Lock,
} from 'lucide-react';
import statsData from '@/data/stats.json';

// Corridor telemetry database for interactive Card 1
const CORRIDOR_TELEMETRY = [
  {
    id: 'india',
    label: 'India (AIQ & State)',
    annualFee: '₹13,610 (Govt) · ₹10.9L (Pvt)',
    beds: '1,200 – 1,850 Attached Teaching Beds',
    regulatory: 'MCC & State DME 85% Rules',
    bondAudit: '0 to 5 Yrs Rural Bond (₹5L–₹30L Penalty)',
    intake: 'MCC Rounds (Aug–Oct)',
    status: 'AIQ 15% / State 85% Audited',
    highlight: 'Govt vs Private merit quota analysis with verified bond liability disclosures.',
  },
  {
    id: 'kazakhstan',
    label: 'Kazakhstan',
    annualFee: '$4,200/yr (₹3.55 Lakh)',
    beds: '1,500+ Regional Clinical Beds',
    regulatory: 'NMC 2021 Gazette (54 + 12 Mo)',
    bondAudit: 'Zero Mandatory Service Bond',
    intake: 'September & February',
    status: 'National Govt Universities',
    highlight: 'Fully compliant with 54-month English medium coursework + 12-month rotation.',
  },
  {
    id: 'russia',
    label: 'Russia',
    annualFee: '$4,500/yr (₹3.80 Lakh)',
    beds: '2,800+ Clinical Hospital Beds',
    regulatory: 'WHO Listed · Bilateral Accord',
    bondAudit: 'Zero Mandatory Service Bond',
    intake: 'September Intake',
    status: 'Bilateral Academic Accord',
    highlight: '6-Year European ECTS MD curriculum with direct flight corridors from Delhi.',
  },
  {
    id: 'georgia',
    label: 'Georgia',
    annualFee: '$5,000/yr (₹4.20 Lakh)',
    beds: '850+ European Accredited Beds',
    regulatory: 'ECTS European Transfer System',
    bondAudit: 'Zero Mandatory Service Bond',
    intake: 'Fall / Spring Intake',
    status: 'USMLE / PLAB Aligned',
    highlight: 'English-medium instruction in EU candidate nation with modern simulation centers.',
  },
  {
    id: 'uzbekistan',
    label: 'Uzbekistan',
    annualFee: '$3,800/yr (₹3.20 Lakh)',
    beds: '1,100+ Teaching Hospital Beds',
    regulatory: 'NMC 2021 Gazette Compliant',
    bondAudit: 'Zero Mandatory Service Bond',
    intake: 'September Intake',
    status: '3h Direct Flight Hub',
    highlight: 'Ultra-close proximity to India, affordable living costs, and dedicated Indian mess.',
  },
];

export default function StatsStrip() {
  const [activeCorridorId, setActiveCorridorId] = useState<string>('india');
  const activeCorridor =
    CORRIDOR_TELEMETRY.find((c) => c.id === activeCorridorId) || CORRIDOR_TELEMETRY[0];

  return (
    <section className="relative overflow-hidden border-y border-hairline bg-[#F8FAFD] py-12 sm:py-16 dark:bg-[#070e22] transition-colors duration-300">
      {/* Background Architectural Ambient Elements */}
      <div className="absolute left-1/4 top-0 h-80 w-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute right-10 bottom-0 h-72 w-72 rounded-full bg-[#16A6B2]/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header: Engineering & Institutional Rigor */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-primary dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
              <span className="flex h-1.5 w-1.5 rounded-full bg-primary dark:bg-blue-400 animate-pulse" />
              <span>Institutional Verification Telemetry</span>
            </div>
            <h2 className="serif-display text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-navy dark:text-white">
              Evidence-based guidance,{' '}
              <span className="serif-italic text-primary dark:text-blue-400">quantified.</span>
            </h2>
            <p className="text-xs sm:text-sm text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
              Every figure reflects real Indian families guided through audited state merit counseling, transparent tuition circulars, and official NMC Gazette compliance.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-hairline bg-white px-4 py-2 text-xs font-semibold text-navy shadow-soft-sm dark:border-blue-900/60 dark:bg-[#0C1832] dark:text-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider">
                Audit Cycle: 2026 Admissions
              </span>
            </div>
          </div>
        </div>

        {/* 2-Tier Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 max-w-6xl mx-auto">
          {/* ============================================================== */}
          {/* CARD 1: 5+ Vetted Medical Corridors (Featured Anchor - 7 Cols) */}
          {/* ============================================================== */}
          <div className="lg:col-span-7 group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-hairline bg-white p-6 sm:p-7 shadow-soft-sm transition-all duration-300 hover:border-primary/40 hover:shadow-soft-lg dark:border-blue-900/50 dark:bg-[#0C1832]">
            {/* Subtle Grid Graphic Background */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

            <div className="relative z-10">
              {/* Card Header & Giant Metric */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-hairline/70 dark:border-blue-900/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:bg-blue-500/15 dark:text-blue-300 border border-primary/15 dark:border-blue-500/20">
                    <Globe2 className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary dark:text-blue-300 block">
                      Audited Corridors
                    </span>
                    <h3 className="serif-display text-lg sm:text-xl font-normal text-navy dark:text-white">
                      Global Hub Telemetry
                    </h3>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-sans text-4xl sm:text-5xl font-semibold tracking-tight text-navy dark:text-white block">
                    {statsData.destinationsCount}
                  </span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider block">
                    ✓ 100% Gazette Vetted
                  </span>
                </div>
              </div>

              {/* Interactive Corridor Selector Pills */}
              <div className="pt-4">
                <div className="text-[11px] font-semibold text-navy-muted dark:text-slate-400 mb-2 flex items-center justify-between">
                  <span>Select jurisdiction for live audit telemetry:</span>
                  <span className="font-mono text-[10px] text-primary dark:text-blue-400 uppercase">
                    Interactive
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Medical Destinations">
                  {CORRIDOR_TELEMETRY.map((corridor) => {
                    const isActive = activeCorridorId === corridor.id;
                    return (
                      <button
                        key={corridor.id}
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCorridorId(corridor.id)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all active:scale-95 ${
                          isActive
                            ? 'btn-signal text-white shadow-soft-sm scale-[1.02]'
                            : 'bg-tint-subtle text-navy hover:bg-tint-hover border border-hairline dark:bg-[#070e22] dark:text-slate-300 dark:border-blue-900/40 dark:hover:bg-[#122244]'
                        }`}
                      >
                        {corridor.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Telemetry Display Console */}
              <div className="mt-4 rounded-2xl border border-hairline/80 bg-tint-subtle/50 p-4 dark:border-blue-900/40 dark:bg-[#070e22]/90 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline/60 pb-2 dark:border-blue-900/30 text-xs">
                  <span className="font-semibold text-navy dark:text-white flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-primary dark:text-blue-400" />
                    {activeCorridor.label} Route Parameters
                  </span>
                  <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    {activeCorridor.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-navy-muted/70 dark:text-slate-400">
                      Tuition Benchmark
                    </span>
                    <p className="font-semibold text-navy dark:text-white">
                      {activeCorridor.annualFee}
                    </p>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-navy-muted/70 dark:text-slate-400">
                      Hospital Capacity
                    </span>
                    <p className="font-semibold text-navy dark:text-white">
                      {activeCorridor.beds}
                    </p>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-navy-muted/70 dark:text-slate-400">
                      Regulatory Standard
                    </span>
                    <p className="font-semibold text-primary dark:text-blue-300">
                      {activeCorridor.regulatory}
                    </p>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-navy-muted/70 dark:text-slate-400">
                      Mandatory Bond Policy
                    </span>
                    <p className="font-semibold text-navy dark:text-white">
                      {activeCorridor.bondAudit}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-navy-muted dark:text-slate-300 leading-relaxed pt-1 border-t border-hairline/60 dark:border-blue-900/30">
                  {activeCorridor.highlight}
                </p>
              </div>
            </div>

            {/* Bottom Card Navigation Link */}
            <div className="relative z-10 pt-4 mt-4 border-t border-hairline/70 dark:border-blue-900/40 flex items-center justify-between text-xs">
              <span className="text-navy-muted dark:text-slate-400">
                Official circulars cited directly from DME & Embassy portals.
              </span>
              <Link
                href="/compare"
                className="inline-flex items-center gap-1 font-bold text-primary dark:text-blue-400 hover:underline"
              >
                <span>Compare Hubs</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* ============================================================== */}
          {/* CARD 2: 1:1 Dedicated Advisory Dossier (5 Cols)                */}
          {/* ============================================================== */}
          <div className="lg:col-span-5 group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-hairline bg-white p-6 sm:p-7 shadow-soft-sm transition-all duration-300 hover:border-primary/40 hover:shadow-soft-lg dark:border-blue-900/50 dark:bg-[#0C1832]">
            <div className="relative z-10 space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-hairline/70 dark:border-blue-900/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400 border border-emerald-500/20">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 block">
                      Direct Human Desk
                    </span>
                    <h3 className="serif-display text-lg sm:text-xl font-normal text-navy dark:text-white">
                      1:1 Advisory Ratio
                    </h3>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-sans text-4xl sm:text-5xl font-semibold tracking-tight text-navy dark:text-white block">
                    {statsData.guidanceRatio}
                  </span>
                  <span className="text-[10px] text-navy-muted dark:text-slate-400 font-semibold uppercase tracking-wider block">
                    Parent + Aspirant
                  </span>
                </div>
              </div>

              {/* Realistic Tactile Counseling Session Dossier Card */}
              <div className="rounded-2xl border border-hairline/80 bg-tint-subtle/50 p-4 dark:border-blue-900/40 dark:bg-[#070e22]/90 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="flex items-center gap-1.5 text-navy dark:text-white">
                    <FileText className="h-3.5 w-3.5 text-primary dark:text-blue-400" />
                    Personalized Advisory Blueprint
                  </span>
                  <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                    30-Min Deep Dive
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2.5 rounded-xl bg-white/80 p-2.5 dark:bg-[#0C1832] border border-hairline/60 dark:border-blue-900/30">
                    <BadgeCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-navy dark:text-white block">
                        NEET Rank vs Merit Mapping
                      </span>
                      <span className="text-[11px] text-navy-muted dark:text-slate-400">
                        AIQ 15% vs State 85% round-by-round closing history.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl bg-white/80 p-2.5 dark:bg-[#0C1832] border border-hairline/60 dark:border-blue-900/30">
                    <BadgeCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-navy dark:text-white block">
                        All-Inclusive 5.5-Yr Budget
                      </span>
                      <span className="text-[11px] text-navy-muted dark:text-slate-400">
                        Tuition, hostel, mess deposits & exchange buffer.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl bg-white/80 p-2.5 dark:bg-[#0C1832] border border-hairline/60 dark:border-blue-900/30">
                    <BadgeCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-navy dark:text-white block">
                        Rural Service Bond Audit
                      </span>
                      <span className="text-[11px] text-navy-muted dark:text-slate-400">
                        State penalty clauses and bank guarantees audited.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Card Action */}
            <div className="relative z-10 pt-4 mt-4 border-t border-hairline/70 dark:border-blue-900/40 flex items-center justify-between text-xs">
              <span className="text-navy-muted dark:text-slate-400 flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                Zero third-party lead selling
              </span>
              <Link
                href="/free-consultation"
                className="inline-flex items-center gap-1 font-bold text-primary dark:text-blue-400 hover:underline"
              >
                <span>Book 1:1 Call</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* ============================================================== */}
          {/* CARD 3: 300+ Families Guided (6 Cols)                          */}
          {/* ============================================================== */}
          <div className="lg:col-span-6 group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-hairline bg-white p-6 sm:p-7 shadow-soft-sm transition-all duration-300 hover:border-primary/40 hover:shadow-soft-lg dark:border-blue-900/50 dark:bg-[#0C1832]">
            <div className="relative z-10 space-y-4">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-hairline/70 dark:border-blue-900/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8E168A]/10 text-[#8E168A] dark:bg-purple-500/15 dark:text-purple-300 border border-[#8E168A]/20">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#8E168A] dark:text-purple-300 block">
                      Authentic Guidance
                    </span>
                    <h3 className="serif-display text-lg sm:text-xl font-normal text-navy dark:text-white">
                      Families Guided
                    </h3>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-sans text-4xl sm:text-5xl font-semibold tracking-tight text-navy dark:text-white block">
                    {statsData.familiesGuided}
                  </span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider block">
                    0% Commission Bias
                  </span>
                </div>
              </div>

              {/* Zero-Broker-Bias Audit Bar & Truth Index */}
              <div className="rounded-2xl border border-hairline/80 bg-tint-subtle/50 p-4 dark:border-blue-900/40 dark:bg-[#070e22]/90 space-y-3">
                <span className="text-[11px] font-semibold text-navy dark:text-white block">
                  The Non-Broker Standard: Our Operating Truth
                </span>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between rounded-xl bg-red-500/5 p-2.5 dark:bg-red-950/20 border border-red-500/20 text-red-700 dark:text-red-300">
                    <span className="font-medium">Traditional Commission Brokers</span>
                    <span className="font-mono text-[11px] font-bold">15%–30% Kickbacks ✕</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-emerald-500/10 p-2.5 dark:bg-emerald-950/30 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300">
                    <span className="font-semibold flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      MMG Institutional Advisory
                    </span>
                    <span className="font-mono text-[11px] font-bold">0% Agent Bias ✓</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div className="rounded-lg bg-white/70 dark:bg-[#0C1832] p-2 border border-hairline/60 dark:border-blue-900/30">
                    <span className="text-base font-bold text-navy dark:text-white block">100%</span>
                    <span className="text-[10px] text-navy-muted dark:text-slate-400">Circular Citations</span>
                  </div>
                  <div className="rounded-lg bg-white/70 dark:bg-[#0C1832] p-2 border border-hairline/60 dark:border-blue-900/30">
                    <span className="text-base font-bold text-navy dark:text-white block">0</span>
                    <span className="text-[10px] text-navy-muted dark:text-slate-400">False Rank Claims</span>
                  </div>
                  <div className="rounded-lg bg-white/70 dark:bg-[#0C1832] p-2 border border-hairline/60 dark:border-blue-900/30">
                    <span className="text-base font-bold text-emerald-600 dark:text-emerald-400 block">4.9 ★</span>
                    <span className="text-[10px] text-navy-muted dark:text-slate-400">Family Trust Rating</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-4 mt-4 border-t border-hairline/70 dark:border-blue-900/40 flex items-center justify-between text-xs">
              <span className="text-navy-muted dark:text-slate-400">
                Zero misinformation policy audited across every consultation.
              </span>
              <Link
                href="/#trust-section"
                className="inline-flex items-center gap-1 font-bold text-primary dark:text-blue-400 hover:underline"
              >
                <span>Read Audit Ethics</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* ============================================================== */}
          {/* CARD 4: 100+ Regulatory Admissions Processed (6 Cols)          */}
          {/* ============================================================== */}
          <div className="lg:col-span-6 group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-hairline bg-white p-6 sm:p-7 shadow-soft-sm transition-all duration-300 hover:border-primary/40 hover:shadow-soft-lg dark:border-blue-900/50 dark:bg-[#0C1832]">
            <div className="relative z-10 space-y-4">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-hairline/70 dark:border-blue-900/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#16A6B2]/10 text-[#087E87] dark:bg-cyan-500/15 dark:text-cyan-300 border border-[#16A6B2]/20">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#087E87] dark:text-cyan-300 block">
                      Direct Processing
                    </span>
                    <h3 className="serif-display text-lg sm:text-xl font-normal text-navy dark:text-white">
                      Admissions Processed
                    </h3>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-sans text-4xl sm:text-5xl font-semibold tracking-tight text-navy dark:text-white block">
                    {statsData.admissionsProcessed}
                  </span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider block">
                    100% Legal Validity
                  </span>
                </div>
              </div>

              {/* Regulatory Compliance Telemetry Matrix */}
              <div className="rounded-2xl border border-hairline/80 bg-tint-subtle/50 p-4 dark:border-blue-900/40 dark:bg-[#070e22]/90 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-navy dark:text-white flex items-center gap-1.5">
                    <Activity className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    Statutory Compliance Verification Rate
                  </span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                    100.0% Pass
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-white/80 p-2.5 dark:bg-[#0C1832] border border-hairline/60 dark:border-blue-900/30 space-y-1">
                    <span className="text-[10px] font-bold text-navy-muted/70 dark:text-slate-400 uppercase block">
                      NMC Gazette 2021
                    </span>
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400 block text-xs">
                      ✓ 54 Mo + 12 Mo Valid
                    </span>
                  </div>

                  <div className="rounded-xl bg-white/80 p-2.5 dark:bg-[#0C1832] border border-hairline/60 dark:border-blue-900/30 space-y-1">
                    <span className="text-[10px] font-bold text-navy-muted/70 dark:text-slate-400 uppercase block">
                      Embassy Apostille
                    </span>
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400 block text-xs">
                      ✓ MEA & Embassy Stamped
                    </span>
                  </div>

                  <div className="rounded-xl bg-white/80 p-2.5 dark:bg-[#0C1832] border border-hairline/60 dark:border-blue-900/30 space-y-1">
                    <span className="text-[10px] font-bold text-navy-muted/70 dark:text-slate-400 uppercase block">
                      License Rejection Rate
                    </span>
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400 block text-xs">
                      0.0% (Zero Rejections)
                    </span>
                  </div>

                  <div className="rounded-xl bg-white/80 p-2.5 dark:bg-[#0C1832] border border-hairline/60 dark:border-blue-900/30 space-y-1">
                    <span className="text-[10px] font-bold text-navy-muted/70 dark:text-slate-400 uppercase block">
                      Fee Receipt Proof
                    </span>
                    <span className="font-semibold text-navy dark:text-white block text-xs">
                      Direct University Receipt
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-4 mt-4 border-t border-hairline/70 dark:border-blue-900/40 flex items-center justify-between text-xs">
              <span className="text-navy-muted dark:text-slate-400">
                Direct statutory regulatory compliance verified before choice-locking.
              </span>
              <Link
                href="/mbbs-abroad"
                className="inline-flex items-center gap-1 font-bold text-primary dark:text-blue-400 hover:underline"
              >
                <span>NMC Gazette Guide</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
