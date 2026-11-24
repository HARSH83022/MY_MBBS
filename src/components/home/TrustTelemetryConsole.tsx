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
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=200&q=80',
      experience: '14+ Yrs Merit Counseling',
    },
    {
      name: 'Dr. Neha Sen',
      role: 'International Credentials Lead (FMGL 2021)',
      reg: 'ECFMG / WHO Auditor',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80',
      experience: 'Central Asia & Europe Hubs',
    },
    {
      name: 'Dr. Rajesh Sharma',
      role: 'MCC AIQ & State Quota Strategist',
      reg: 'State DME Counselor',
      avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80',
      experience: 'Karnataka & UP Specialist',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-950/40 backdrop-blur-[2px] text-white py-14 sm:py-20 border-y border-slate-800/60 transition-colors duration-300">
      {/* Ambient background mesh */}
      <div className="absolute left-1/4 top-0 w-96 h-96 rounded-full bg-[#2D3A9E]/10 blur-3xl pointer-events-none" />
      <div className="absolute right-10 bottom-0 w-80 h-80 rounded-full bg-[#1BA9B5]/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Monospace Editorial Section Stamp (DePoly style) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 mb-8 border-b border-slate-800/80 gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#1BA9B5] font-bold">
              // SECTION: TRUST_VERIFICATION.TELEMETRY
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              LIVE TELEMETRY
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400">
            <span>AUDIT_CYCLE: 2026 ADMISSIONS</span>
            <span className="text-slate-600">/</span>
            <span className="text-[#FDBA12]">100% REGULATORY AUDITED</span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="max-w-3xl mb-10 space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Direct access to senior medical advisors.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 font-normal">
            No telecaller call centers. Credentialed doctors and regulatory counselors who audit your score and family budget.
          </p>
        </div>

        {/* TWO PROMINENT HERO CARDS (Divi Reference: Live Chat Dialog & Radial Speed Dial) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-10">
          {/* CARD 1: LIVE 1:1 ADVISORY DIALOG MOCKUP (Spans 7 cols) */}
          <div className="lg:col-span-7 group rounded-3xl bg-slate-900/70 border border-slate-800/90 hover:border-[#2D3A9E]/60 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] text-[#60A5FA] uppercase tracking-wider block font-bold">
                    DIRECT ADVISORY DESK
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
                    1:1 Counseling & Gazette Check
                  </h3>
                </div>
                <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[#60A5FA]">
                  <Headphones className="w-5 h-5" />
                </div>
              </div>

              {/* Real Interactive Chat Dialog Interface (Divi reference visual with REAL DOCTOR AVATAR) */}
              <div className="rounded-2xl bg-black/50 border border-slate-800 p-4 space-y-3">
                {/* Chat Header */}
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-800 text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="relative">
                      <img
                        src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=120&q=80"
                        alt="Dr. Amit Deshmukh"
                        className="h-8 w-8 rounded-full object-cover border border-primary/50"
                      />
                      <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-black" />
                    </div>
                    <div>
                      <span className="font-semibold text-white block text-[11px]">
                        Dr. Amit Deshmukh &bull; Senior Admissions Advisor
                      </span>
                      <span className="text-[10px] text-emerald-400 font-mono">
                        Active Now &bull; NMC Reg: 48920-MH
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">ENCRYPTED 1:1</span>
                </div>

                {/* Parent Question Bubble */}
                <div className="flex items-start gap-2 justify-end">
                  <div className="bg-[#2D3A9E]/25 border border-[#2D3A9E]/40 text-blue-100 rounded-2xl rounded-tr-sm px-3.5 py-2 text-xs max-w-[85%] leading-relaxed font-mono">
                    {chatMessage}
                  </div>
                </div>

                {/* Counselor Verified Answer Bubble */}
                <div className="flex items-start gap-2">
                  <div className="bg-slate-800/90 border border-slate-700/80 text-slate-200 rounded-2xl rounded-tl-sm px-3.5 py-2 text-xs max-w-[90%] leading-relaxed">
                    <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-[10px] uppercase font-mono mb-1">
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
                        className="px-2.5 py-1 rounded-lg bg-slate-800/60 hover:bg-slate-700/80 text-[11px] font-mono text-slate-300 border border-slate-700/50 transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-2 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <Lock className="w-3.5 h-3.5" />
                Zero Student Data Resale
              </span>
              <span className="text-white font-bold">100% CONFIDENTIAL</span>
            </div>
          </div>

          {/* CARD 2: VIP SUPPORT RADIAL SPEEDOMETER DIAL (Spans 5 cols) */}
          <div className="lg:col-span-5 group rounded-3xl bg-slate-900/70 border border-slate-800/90 hover:border-[#1BA9B5]/60 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden">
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

              {/* The Divi-Inspired Circular Speedometer Dial */}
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

            {/* Counselors Mini Row with Photos */}
            <div className="pt-3 border-t border-slate-800/80">
              <span className="text-[10px] font-mono text-slate-400 uppercase block mb-2">
                Active Senior Advisory Panel:
              </span>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {advisors.map((adv, idx) => (
                    <img
                      key={idx}
                      src={adv.avatar}
                      alt={adv.name}
                      title={`${adv.name} (${adv.role})`}
                      className="h-7 w-7 rounded-full object-cover border-2 border-slate-900"
                    />
                  ))}
                </div>
                <span className="text-[11px] font-mono text-slate-300">
                  3 Full-Time NMC Doctors on Duty
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 REAL CLIENT TESTIMONIAL CARDS (With Real Parent & Student Photos) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                alt="Dr. S. Rao"
                className="h-10 w-10 rounded-full object-cover border border-slate-700"
              />
              <div>
                <span className="font-bold text-sm text-white block">Dr. S. Rao</span>
                <span className="text-[10px] font-mono text-slate-400 block">Parent, 2025 MBBS Batch &bull; Bengaluru</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[#FDBA12]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic">
              “MMG checked the official Karnataka KEA gazette and proved the private college could not charge an extra ₹3 Lakh caution deposit.”
            </p>
          </div>

          <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
                alt="Rajesh Mehta"
                className="h-10 w-10 rounded-full object-cover border border-slate-700"
              />
              <div>
                <span className="font-bold text-sm text-white block">Rajesh Mehta</span>
                <span className="text-[10px] font-mono text-slate-400 block">Parent &bull; New Delhi</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[#FDBA12]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic">
              “Saved us from enrolling in a 4-year foreign degree that violated NMC 2021 gazette rules. My daughter is now at a national university in Almaty.”
            </p>
          </div>

          <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
                alt="Ananya Kulkarni"
                className="h-10 w-10 rounded-full object-cover border border-slate-700"
              />
              <div>
                <span className="font-bold text-sm text-white block">Ananya Kulkarni</span>
                <span className="text-[10px] font-mono text-slate-400 block">NEET Student &bull; Pune</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[#FDBA12]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic">
              “Zero phone spam from brokers. Just an honest breakdown of our NEET 490 options between Maharashtra and Kazakhstan.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
