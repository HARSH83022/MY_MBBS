'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  Headphones,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
  Clock,
  Star,
  Send,
  User,
  Activity,
  BadgeCheck,
} from 'lucide-react';
import FrostedCard from '@/components/ui/FrostedCard';

export default function TrustTelemetryConsole() {
  // Live Chat interactive simulation state
  const [chatMessage, setChatMessage] = useState<string>(
    'NEET 542, General Category, Karnataka Domicile. What are my private KEA options?'
  );
  const [activeReply, setActiveReply] = useState<string>(
    'Based on 542 NEET score and Karnataka domicile, KEA Private Quota cutoffs are within reach. Verified tuition is ₹10.92L/yr under state FRC.'
  );

  const quickPrompts = [
    {
      label: 'Karnataka KEA Private',
      prompt: 'NEET 542, General, KA Domicile. What are KEA private options?',
      reply: 'At 542 NEET score, premier private colleges in Bengaluru and Mangaluru fall well within Round 1 & 2 cutoffs at ₹10.92L/yr.',
    },
    {
      label: 'Kazakhstan 54-Month Audit',
      prompt: 'Is Kazakhstan 5.8-year MD recognized under NMC 2021 Gazette?',
      reply: 'Yes. National universities like Almaty Central strictly provide 54 months physical English coursework + 12 months clinical internship.',
    },
    {
      label: 'UP DGME Merit Fees',
      prompt: 'What is the actual fee structure for UP private medical colleges?',
      reply: 'UP DGME sets tuition between ₹10.5L – ₹13.2L/yr with mandatory ₹5L security deposit deposited directly with the nodal agency.',
    },
  ];

  const advisors = [
    {
      name: 'Dr. Amit Deshmukh',
      role: 'Senior Regulatory Admissions Advisor',
      reg: 'NMC Reg: 48920-MH',
      initials: 'AD',
      experience: '14+ Yrs Merit Counseling',
    },
    {
      name: 'Dr. Neha Sen',
      role: 'International Credentials Lead (FMGL 2021)',
      reg: 'ECFMG / WHO Auditor',
      initials: 'NS',
      experience: 'Central Asia & Europe Hubs',
    },
    {
      name: 'Dr. Rajesh Sharma',
      role: 'MCC AIQ & State Quota Strategist',
      reg: 'State DME Counselor',
      initials: 'RS',
      experience: 'Karnataka & UP Specialist',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-transparent text-navy dark:text-white py-20 sm:py-28 transition-colors duration-300 border-t border-slate-200/40 dark:border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ASYMMETRICAL EDITORIAL SECTION HEADER (Tempo Reference Style) */}
        <div className="max-w-6xl mx-auto mb-14 sm:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy dark:text-white leading-[1.12]">
                Direct access to{' '}
                <span className="relative inline-flex items-center px-2.5 sm:px-3.5 py-0.5 my-0.5 rounded-md sm:rounded-lg border-[2px] border-[#D97706] dark:border-[#FBBF24] bg-amber-100/90 dark:bg-[#FBBF24]/15 text-navy dark:text-white shadow-[0_3px_12px_rgba(217,119,6,0.20),_0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_0_26px_rgba(251,191,36,0.32)]">
                  senior medical advisors.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                No telecaller call centers. Credentialed doctors and regulatory counselors who audit your NEET score and family budget directly.
              </p>
              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold text-[10px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  LIVE TELEMETRY
                </span>
                <span>/</span>
                <span className="text-[#D97706] dark:text-[#FBBF24] font-semibold">100% REGULATORY AUDITED</span>
              </div>
            </div>
          </div>
        </div>

        {/* TWO PROMINENT HERO BENTO CARDS */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
          {/* CARD 1: LIVE 1:1 ADVISORY DIALOG MOCKUP (Spans 7 cols) */}
          <FrostedCard variant="elevated" className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] text-[#2563EB] dark:text-[#60A5FA] uppercase tracking-wider block font-bold">
                    DIRECT ADVISORY DESK
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-navy dark:text-white tracking-tight mt-0.5">
                    1:1 Counseling & Gazette Check
                  </h3>
                </div>
                <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA]">
                  <Headphones className="w-5 h-5" />
                </div>
              </div>

              {/* Real Interactive Chat Dialog Interface */}
              <div className="rounded-2xl backdrop-blur-md bg-slate-100/70 dark:bg-black/50 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
                {/* Chat Header */}
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/80 dark:border-slate-800 text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="relative">
                      <div className="h-8 w-8 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center text-primary font-mono font-bold text-xs">
                        AD
                      </div>
                      <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-black" />
                    </div>
                    <div>
                      <span className="font-semibold text-navy dark:text-white block text-[11px]">
                        Dr. Amit Deshmukh &bull; Senior Admissions Advisor
                      </span>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono">
                        Active Now &bull; NMC Reg: 48920-MH
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">ENCRYPTED 1:1</span>
                </div>

                {/* Parent Question Bubble */}
                <div className="flex items-start gap-2 justify-end">
                  <div className="bg-[#2D3A9E]/15 dark:bg-[#2D3A9E]/25 border border-[#2D3A9E]/30 text-navy dark:text-blue-100 rounded-2xl rounded-tr-sm px-3.5 py-2 text-xs max-w-[85%] leading-relaxed font-mono">
                    {chatMessage}
                  </div>
                </div>

                {/* Counselor Verified Answer Bubble */}
                <div className="flex items-start gap-2">
                  <div className="bg-white/80 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 rounded-2xl rounded-tl-sm px-3.5 py-2 text-xs max-w-[90%] leading-relaxed shadow-sm">
                    <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold text-[10px] uppercase font-mono mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Statutory Gazette Verified
                    </div>
                    {activeReply}
                  </div>
                </div>

                {/* Quick Simulation Pills */}
                <div className="pt-2">
                  <span className="text-[10px] font-mono uppercase text-slate-500 block mb-1.5">
                    Click to test advice telemetry:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {quickPrompts.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setChatMessage(item.prompt);
                          setActiveReply(item.reply);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-800/60 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 text-[11px] font-mono text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/50 transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
              <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                <Lock className="w-3.5 h-3.5" />
                Zero Student Data Resale
              </span>
              <span className="text-navy dark:text-white font-bold">100% CONFIDENTIAL</span>
            </div>
          </FrostedCard>

          {/* CARD 2: VIP SUPPORT RADIAL SPEEDOMETER DIAL (Spans 5 cols - Dark Contrast Bento) */}
          <FrostedCard variant="dark" className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] text-[#2DD4BF] uppercase tracking-wider block font-bold">
                    RESPONSE VELOCITY
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
                    Same-Day Counselor SLA
                  </h3>
                </div>
                <div className="h-10 w-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-[#2DD4BF]">
                  <Clock className="w-5 h-5" />
                </div>
              </div>

              {/* Circular Speedometer Dial */}
              <div className="flex flex-col items-center justify-center py-2">
                <div className="relative h-40 w-40 flex items-center justify-center">
                  <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="transparent"
                      stroke="#1E293B"
                      strokeWidth="8"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="transparent"
                      stroke="url(#dialGradient)"
                      strokeWidth="8"
                      strokeDasharray="264"
                      strokeDashoffset="65"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="dialGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1BA9B5" />
                        <stop offset="60%" stopColor="#2D3A9E" />
                        <stop offset="100%" stopColor="#FDBA12" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="absolute flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-extrabold font-mono text-white tracking-tight">
                      &lt; 30
                    </span>
                    <span className="text-[10px] font-mono uppercase text-[#FDBA12] font-bold tracking-widest mt-0.5">
                      MINUTES
                    </span>
                    <span className="text-[9px] font-mono text-slate-400">
                      Advisory SLA
                    </span>
                  </div>
                </div>

                <div className="text-center space-y-1 mt-1">
                  <span className="text-xs font-bold text-white block">
                    Zero Call Center Middlemen
                  </span>
                  <p className="text-[11px] text-slate-400 max-w-xs">
                    Families connect directly with credentialed medical advisors on the same day.
                  </p>
                </div>
              </div>
            </div>

            {/* Counselors Mini Row with Verified Monogram Badges */}
            <div className="pt-3 border-t border-slate-800/80">
              <span className="text-[10px] font-mono text-slate-400 uppercase block mb-2">
                Active Senior Advisory Panel:
              </span>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {advisors.map((adv, idx) => (
                    <div
                      key={idx}
                      title={`${adv.name} (${adv.role})`}
                      className="h-7 w-7 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center font-mono text-[9px] font-bold text-primary shadow-sm"
                    >
                      {adv.initials}
                    </div>
                  ))}
                </div>
                <span className="text-[11px] font-mono text-slate-300">
                  3 Full-Time NMC Doctors on Duty
                </span>
              </div>
            </div>
          </FrostedCard>
        </div>

        {/* 3 REAL CLIENT TESTIMONIAL BENTO CARDS */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          <FrostedCard variant="default" className="p-5 sm:p-6 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center font-mono font-bold text-blue-600 dark:text-blue-400 text-xs shrink-0">
                  SR
                </div>
                <div>
                  <span className="font-bold text-sm text-navy dark:text-white block">Dr. S. Rao</span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 block">Parent, 2025 MBBS Batch &bull; Bengaluru</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-[#FDBA12]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed italic">
                “MMG checked the official Karnataka KEA gazette and proved the private college could not charge an extra ₹3 Lakh caution deposit.”
              </p>
            </div>
            <div className="pt-2 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>KEA QUOTA AUDIT</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">VERIFIED</span>
            </div>
          </FrostedCard>

          <FrostedCard variant="default" className="p-5 sm:p-6 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center font-mono font-bold text-[#D97706] dark:text-[#FBBF24] text-xs shrink-0">
                  RM
                </div>
                <div>
                  <span className="font-bold text-sm text-navy dark:text-white block">Rajesh Mehta</span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 block">Parent &bull; New Delhi</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-[#FDBA12]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed italic">
                “Saved us from enrolling in a 4-year foreign degree that violated NMC 2021 gazette rules. My daughter is now at a national university in Almaty.”
              </p>
            </div>
            <div className="pt-2 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>FMGL 2021 AUDIT</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">VERIFIED</span>
            </div>
          </FrostedCard>

          <FrostedCard variant="default" className="p-5 sm:p-6 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center justify-center font-mono font-bold text-[#0D9488] dark:text-[#2DD4BF] text-xs shrink-0">
                  AK
                </div>
                <div>
                  <span className="font-bold text-sm text-navy dark:text-white block">Ananya Kulkarni</span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 block">NEET Student &bull; Pune</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-[#FDBA12]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed italic">
                “Zero phone spam from brokers. Just an honest breakdown of our NEET 490 options between Maharashtra and Kazakhstan.”
              </p>
            </div>
            <div className="pt-2 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>ZERO DATA RESALE</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">VERIFIED</span>
            </div>
          </FrostedCard>
        </div>
      </div>
    </section>
  );
}
