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
    <section className="py-14 sm:py-20 bg-transparent dark:bg-transparent text-navy dark:text-white transition-colors duration-300 relative border-t border-slate-200/40 dark:border-white/5">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 dark:bg-slate-900 px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-wider text-primary border border-slate-200 dark:border-white/10 shadow-soft-sm">
            <span>[ // 03 · THE TRANSPARENCY LEDGER ]</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy dark:text-white leading-tight">
            Broker pitch vs. what the law says.
          </h2>

          <p className="text-sm sm:text-base text-navy-muted dark:text-slate-300 font-normal">
            Before signing any admission contract or paying fees, cross-check against official statutory gazettes.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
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
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
                filter === tab.id
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10 hover:text-navy dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Comparison Cards (Visual Mythbuster Style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-3xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/90 dark:border-white/10 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 dark:border-white/10">
                  <span className="font-bold text-sm text-navy dark:text-white flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center font-mono text-[10px]">
                      0{idx + 1}
                    </span>
                    {item.topic}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 px-2.5 py-0.5 rounded-full border border-slate-200/80 dark:border-white/10">
                    {item.citation}
                  </span>
                </div>

                {/* Struck-through Myth */}
                <div className="rounded-xl bg-rose-50/80 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/40 p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-rose-700 dark:text-rose-400 font-bold uppercase font-mono text-[10px]">
                    <XCircle className="w-3.5 h-3.5 shrink-0" />
                    Commercial Broker Claim (Myth)
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-xs italic line-through opacity-85">
                    {item.myth}
                  </p>
                </div>

                {/* Statutory Fact */}
                <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/40 p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-bold uppercase font-mono text-[10px]">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    Official Law & Gazette Reality
                  </div>
                  <p className="text-slate-800 dark:text-slate-200 text-xs font-medium leading-relaxed">
                    {item.reality}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
