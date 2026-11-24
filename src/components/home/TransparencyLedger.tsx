'use client';

import React, { useState } from 'react';
import {
  XCircle,
  CheckCircle2,
  AlertTriangle,
  Scale,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import FrostedCard from '@/components/ui/FrostedCard';

interface LedgerItem {
  id: string;
  category: 'eligibility' | 'duration' | 'fees' | 'privacy';
  topic: string;
  myth: string;
  reality: string;
  citation: string;
}

const LEDGER_ITEMS: LedgerItem[] = [
  {
    id: 'neet-mandatory',
    category: 'eligibility',
    topic: 'Admission Without Qualifying NEET',
    myth: '“We can manage direct MBBS seat allocation even if you score below NEET cutoff marks.”',
    reality: 'Strictly void by law. NMC Act Section 14 mandates NEET qualification as non-negotiable for all domestic and foreign admissions.',
    citation: 'NMC Act 2019 § 14 · Supreme Court Bench Order',
  },
  {
    id: 'foreign-duration',
    category: 'duration',
    topic: 'Shortened 3-Year / Online Foreign Degrees',
    myth: '“Complete fast-track medical degree in 3 or 4 years with online theory credits to save money.”',
    reality: 'Degree is invalid in India. NMC FMGL 2021 mandates minimum 54 months continuous physical English coursework + 12 months internship.',
    citation: 'NMC FMGL Regulations 2021 Gazette',
  },
  {
    id: 'hidden-fees',
    category: 'fees',
    topic: 'Hidden Demand Drafts & Caution Deposits',
    myth: '“Tuition is very low, just pay an initial token and the balance can be negotiated later.”',
    reality: 'Unregulated brokers conceal hostel markups and caution fees. MMG audits the state gazette fee schedule before you apply.',
    citation: 'State Fee Regulatory Committee (FRC) Gazette',
  },
  {
    id: 'lead-resale',
    category: 'privacy',
    topic: 'Selling Family Phone Numbers to Call Centers',
    myth: '“Enter your phone number on our free portal to download cutoff PDF.”',
    reality: 'Aggregators sell your phone number to 15+ sub-agents. MMG operates an encrypted 1:1 advisory vault with zero data commercialization.',
    citation: 'MMG Zero Third-Party Resale Guarantee',
  },
];

export default function TransparencyLedger() {
  const [filter, setFilter] = useState<string>('all');

  const filteredItems =
    filter === 'all'
      ? LEDGER_ITEMS
      : LEDGER_ITEMS.filter((item) => item.category === filter);

  return (
    <section className="py-20 sm:py-28 bg-transparent text-navy dark:text-white transition-colors duration-300 relative border-t border-slate-200/40 dark:border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ASYMMETRICAL EDITORIAL SECTION HEADER (Tempo Reference Style) */}
        <div className="max-w-6xl mx-auto mb-14 sm:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy dark:text-white leading-[1.12]">
                Broker pitch vs. what the law says.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                Before signing any admission contract or paying fees, cross-check against official statutory gazettes and court orders.
              </p>
            </div>
          </div>
        </div>

        {/* Tactile Frosted Filter Pills */}
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 mb-8">
          {[
            { id: 'all', label: 'All 4 Legal Audits' },
            { id: 'eligibility', label: 'NEET Qualification' },
            { id: 'duration', label: '54-Month Coursework' },
            { id: 'fees', label: 'Fee Circulars' },
            { id: 'privacy', label: 'Zero Spam Privacy' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold backdrop-blur-2xl transition-all ${
                filter === tab.id
                  ? 'bg-primary text-white shadow-md shadow-primary/20 scale-[1.02]'
                  : 'bg-white/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 border border-white/80 dark:border-white/10 hover:bg-white dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Comparison Cards in Master Bento Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {filteredItems.map((item, idx) => (
            <FrostedCard
              key={item.id}
              variant="default"
              className="p-6 sm:p-7 flex flex-col justify-between hover:scale-[1.01] transition-transform duration-200"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/60 dark:border-white/10">
                  <span className="font-bold text-sm sm:text-base text-navy dark:text-white flex items-center gap-2">
                    <span className="h-6 w-6 rounded-full bg-primary/15 text-primary flex items-center justify-center font-mono text-xs font-bold">
                      0{idx + 1}
                    </span>
                    {item.topic}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 bg-white/80 dark:bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-200/80 dark:border-white/10">
                    {item.citation}
                  </span>
                </div>

                {/* Struck-through Myth */}
                <div className="rounded-2xl bg-rose-500/10 dark:bg-rose-950/20 border border-rose-500/20 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-bold uppercase font-mono text-[10px]">
                    <XCircle className="w-3.5 h-3.5 shrink-0" />
                    Commercial Broker Claim (Myth)
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-xs italic line-through opacity-85">
                    {item.myth}
                  </p>
                </div>

                {/* Statutory Fact */}
                <div className="rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/20 border border-emerald-500/20 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold uppercase font-mono text-[10px]">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    Official Law & Gazette Reality
                  </div>
                  <p className="text-slate-900 dark:text-slate-100 text-xs font-medium leading-relaxed">
                    {item.reality}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span>STATUTORY COMPLIANCE</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  MANDATORY AUDIT
                </span>
              </div>
            </FrostedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
