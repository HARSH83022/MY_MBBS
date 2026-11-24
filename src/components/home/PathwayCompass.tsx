'use client';

import React, { useState } from 'react';
import {
  Compass,
  ArrowRight,
  CheckCircle2,
  DollarSign,
  GraduationCap,
  Sparkles,
  Sliders,
  Scale,
  Building,
  Plane,
  Bed,
} from 'lucide-react';
import Link from 'next/link';

interface ScoreTier {
  id: string;
  label: string;
  rangeText: string;
  indiaOption: {
    title: string;
    badge: string;
    badgeColor: string;
    fee: string;
    bond: string;
    feasibility: string;
    chance: string;
    chancePercent: number;
    imageUrl: string;
  };
  abroadOption: {
    title: string;
    badge: string;
    badgeColor: string;
    fee: string;
    flight: string;
    feasibility: string;
    chance: string;
    chancePercent: number;
    imageUrl: string;
  };
}

const SCORE_TIERS: Record<string, ScoreTier> = {
  '650': {
    id: '650',
    label: '650+ (Top 1%)',
    rangeText: 'NEET AIR 1 – 4,500',
    indiaOption: {
      title: 'AIIMS & Premier Central (MAMC, VMMC)',
      badge: 'All India Quota (15%)',
      badgeColor: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
      fee: '₹1,355 – ₹5,850 / yr',
      bond: '0 Years (Zero Bond)',
      feasibility: 'High Merit Direct Allotment',
      chance: '95% AIQ Chance',
      chancePercent: 95,
      imageUrl: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=400&q=80',
    },
    abroadOption: {
      title: 'Not Recommended (Domestic AIQ Priority)',
      badge: 'Domestic Priority',
      badgeColor: 'bg-slate-500/15 text-slate-700 dark:text-slate-400 border-slate-500/30',
      fee: '—',
      flight: '—',
      feasibility: 'Top Domestic Govt Seats Preferred',
      chance: '100% Eligible (Backup)',
      chancePercent: 100,
      imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=400&q=80',
    },
  },
  '580': {
    id: '580',
    label: '580 – 649',
    rangeText: 'State Govt & Semi-Govt Merit',
    indiaOption: {
      title: 'State Government Medical Colleges',
      badge: 'State Domicile Quota (85%)',
      badgeColor: 'bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30',
      fee: '₹13,610 – ₹85,000 / yr',
      bond: '1 – 2 Years Mandatory',
      feasibility: 'High (State Domicile)',
      chance: '88% State Merit Chance',
      chancePercent: 88,
      imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=400&q=80',
    },
    abroadOption: {
      title: 'Bilateral Accord National Universities',
      badge: 'WHO & NMC Gazette',
      badgeColor: 'bg-teal-500/15 text-teal-700 dark:text-teal-400 border-teal-500/30',
      fee: '$4,500 / yr (₹3.80 Lakh)',
      flight: '3h – 6h Direct Flight',
      feasibility: '100% Eligible (Backup)',
      chance: '100% Direct Allotment',
      chancePercent: 100,
      imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400&q=80',
    },
  },
  '450': {
    id: '450',
    label: '450 – 579',
    rangeText: 'Pvt Merit Quota vs Top Abroad',
    indiaOption: {
      title: 'Karnataka KEA / UP Private Merit Quota',
      badge: 'Centralized Counseling',
      badgeColor: 'bg-purple-500/15 text-purple-700 dark:text-purple-400 border-purple-500/30',
      fee: '₹10.92L – ₹14.5L / yr',
      bond: '1 Year (₹10L Clause)',
      feasibility: 'Merit-Contingent on Budget',
      chance: '82% Private Quota Chance',
      chancePercent: 82,
      imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=400&q=80',
    },
    abroadOption: {
      title: 'Kazakhstan / Russia Premier Hubs',
      badge: '54 Mo English + 12 Mo Clerkship',
      badgeColor: 'bg-teal-500/15 text-teal-700 dark:text-teal-400 border-teal-500/30',
      fee: '$4,200 / yr (₹3.55 Lakh)',
      flight: '3h 15m Direct (Almaty)',
      feasibility: 'Optimal Cost-to-Clinical Ratio',
      chance: '98% Direct Admission',
      chancePercent: 98,
      imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=400&q=80',
    },
  },
  '300': {
    id: '300',
    label: '300 – 449',
    rangeText: 'NMC Abroad vs Deemed Pvt',
    indiaOption: {
      title: 'MCC All India Deemed Universities',
      badge: 'Deemed Institutional',
      badgeColor: 'bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30',
      fee: '₹18.5L – ₹26.0L / yr',
      bond: '0 to 1 Year',
      feasibility: 'High Budget (₹1Cr+)',
      chance: '90% (Budget Permitting)',
      chancePercent: 90,
      imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=400&q=80',
    },
    abroadOption: {
      title: 'Uzbekistan / Georgia / Kazakhstan',
      badge: 'NMC 2021 Gazette Compliant',
      badgeColor: 'bg-teal-500/15 text-teal-700 dark:text-teal-400 border-teal-500/30',
      fee: '$3,800 – $4,200 / yr',
      flight: '3h – 6h Flight Hubs',
      feasibility: 'Highest Recommended',
      chance: '95% Direct Admission',
      chancePercent: 95,
      imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    },
  },
  'cutoff': {
    id: 'cutoff',
    label: '160 – 299 (Qualifying)',
    rangeText: 'Budget Abroad Corridors',
    indiaOption: {
      title: 'Management / NRI Deemed Seats',
      badge: 'Management Quota',
      badgeColor: 'bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-500/30',
      fee: '₹30L – ₹45L / yr',
      bond: 'Varies by Institution',
      feasibility: 'Ultra High Budget Only',
      chance: '50% (High NRI Fees)',
      chancePercent: 50,
      imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=400&q=80',
    },
    abroadOption: {
      title: 'Affordable NMC Gazette Hubs',
      badge: 'English Medium Verified',
      badgeColor: 'bg-teal-500/15 text-teal-700 dark:text-teal-400 border-teal-500/30',
      fee: '$3,500 – $3,800 / yr',
      flight: '3h Direct Flight',
      feasibility: 'Direct National University',
      chance: '92% Direct Admission',
      chancePercent: 92,
      imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=400&q=80',
    },
  },
};

export default function PathwayCompass() {
  const [selectedScore, setSelectedScore] = useState<string>('450');
  const activeTier = SCORE_TIERS[selectedScore] || SCORE_TIERS['450'];

  return (
    <section className="py-14 sm:py-20 bg-transparent dark:bg-transparent text-navy dark:text-white transition-colors duration-300 relative border-t border-slate-200/40 dark:border-white/5">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-slate-900 px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-wider text-primary border border-slate-200 dark:border-white/10 shadow-soft-sm">
            <span>[ // 03 · REAL-TIME ADMISSIONS COMPASS ]</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy dark:text-white leading-tight">
            Select your expected NEET score.
          </h2>

          <p className="text-sm sm:text-base text-navy-muted dark:text-slate-300 font-normal">
            Instantly compare domestic seat feasibility against foreign medical hubs with honest fee and bond disclosures.
          </p>
        </div>

        {/* TACTILE SCORE SELECTOR BAR */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-sm flex flex-wrap gap-1.5 justify-between">
            {Object.values(SCORE_TIERS).map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedScore(tier.id)}
                className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs font-mono font-bold transition-all text-center ${
                  selectedScore === tier.id
                    ? 'bg-primary text-white shadow-md shadow-primary/20 scale-[1.02]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>{tier.label}</span>
              </button>
            ))}
          </div>
          <div className="text-center mt-2 font-mono text-[11px] text-slate-400">
            Current Tier: <span className="text-primary font-bold">{activeTier.rangeText}</span>
          </div>
        </div>

        {/* DUAL COMPARISON WIDGET: India vs Abroad with REAL CAMPUS PHOTOS */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* INDIA ROUTE TELEMETRY */}
          <div className="rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/10 overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col justify-between">
            <div>
              {/* Photo Banner with Probability Chip */}
              <div className="relative h-40 w-full bg-slate-900 overflow-hidden">
                <img
                  src={activeTier.indiaOption.imageUrl}
                  alt={activeTier.indiaOption.title}
                  className="w-full h-full object-cover filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-blue-400 border border-blue-500/30 text-[10px] font-mono font-bold">
                    <Building className="w-3 h-3" />
                    MBBS in India
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <span className="text-xs font-bold font-mono">
                    {activeTier.indiaOption.chance}
                  </span>
                  <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-md font-bold">
                    DOMICILE MERIT
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="text-lg font-bold text-navy dark:text-white">
                  {activeTier.indiaOption.title}
                </h3>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-white/5 p-3 space-y-2 text-xs font-mono">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 uppercase text-[10px]">Tuition Spectrum:</span>
                    <span className="font-bold text-navy dark:text-white text-sm">{activeTier.indiaOption.fee}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 uppercase text-[10px]">Mandatory Bond:</span>
                    <span className="font-bold text-amber-600 dark:text-amber-400">{activeTier.indiaOption.bond}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0">
              <Link
                href="/mbbs-in-india"
                className="w-full inline-flex items-center justify-between rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-primary hover:text-white text-navy dark:text-white font-semibold text-xs py-2.5 px-4 transition-all"
              >
                <span>Explore Indian Medical Hubs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* ABROAD ROUTE TELEMETRY */}
          <div className="rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/10 overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col justify-between">
            <div>
              {/* Photo Banner with Probability Chip */}
              <div className="relative h-40 w-full bg-slate-900 overflow-hidden">
                <img
                  src={activeTier.abroadOption.imageUrl}
                  alt={activeTier.abroadOption.title}
                  className="w-full h-full object-cover filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-teal-400 border border-teal-500/30 text-[10px] font-mono font-bold">
                    <Plane className="w-3 h-3" />
                    MBBS Abroad
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <span className="text-xs font-bold font-mono">
                    {activeTier.abroadOption.chance}
                  </span>
                  <span className="text-[10px] font-mono bg-teal-500/20 text-[#2DD4BF] border border-teal-500/30 px-2 py-0.5 rounded-md font-bold">
                    NMC GAZETTE OK
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="text-lg font-bold text-navy dark:text-white">
                  {activeTier.abroadOption.title}
                </h3>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-white/5 p-3 space-y-2 text-xs font-mono">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 uppercase text-[10px]">Annual Tuition:</span>
                    <span className="font-bold text-navy dark:text-white text-sm">{activeTier.abroadOption.fee}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 uppercase text-[10px]">Flight Duration:</span>
                    <span className="font-bold text-sky-600 dark:text-sky-400">{activeTier.abroadOption.flight}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0">
              <Link
                href="/mbbs-abroad"
                className="w-full inline-flex items-center justify-between rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#1BA9B5] hover:text-white text-navy dark:text-white font-semibold text-xs py-2.5 px-4 transition-all"
              >
                <span>Explore Abroad Medical Hubs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
