'use client';

import React from 'react';
import { ShieldCheck, FileText, Ban, AlertTriangle, CheckCheck } from 'lucide-react';

export default function TrustSection() {
  const rules = [
    {
      icon: FileText,
      title: 'Official Regulatory Citations',
      desc: 'Every college tuition, quota fee, and hospital bed count links to an official state DME or university gazette.',
      highlight: 'Every fee record links to state circulars & official prospectuses',
    },
    {
      icon: Ban,
      title: 'Zero Fake Probability Calculators',
      desc: 'We will never promise you a seat based on an algorithmic gimmick. Seat allocation is determined by legal counselling boards alone.',
      highlight: 'No fake 99% probability scores or rank manipulators',
    },
    {
      icon: AlertTriangle,
      title: 'Unconfirmed Values Are Flagged',
      desc: 'If an academy has not released its audited fee schedule, we label it "Not confirmed" with a visible warning rather than guessing.',
      highlight: 'Unconfirmed fees are labeled with warning tags, never zero',
    },
  ];

  return (
    <section id="trust-section" className="relative overflow-hidden py-12 sm:py-14 bg-[#F7F9FD] dark:bg-[#04091a] border-b border-hairline">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center space-y-2.5 mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-3.5 py-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Uncompromising Ethics</span>
          </div>
          <h2 className="serif-display text-section-title text-navy">
            Every figure has a source and a date.
          </h2>
          <p className="text-sm sm:text-base text-navy-muted leading-relaxed">
            While the internet is flooded with fake guarantees, MMG operates on institutional evidence. We never publish an estimate without flagging it as an estimate.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {rules.map((r, i) => {
            const Icon = r.icon;
            return (
              <div
                key={i}
                className="premium-card relative overflow-hidden bg-white dark:bg-[#070f24] p-6 sm:p-7 space-y-4 min-h-[250px]"
              >
                <div className={`absolute inset-x-0 top-0 h-1 ${i === 1 ? 'bg-[#18A6B3]' : i === 2 ? 'bg-[#FFC20E]' : 'bg-primary'}`} />
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white dark:bg-[#0d1c3e] text-primary border border-hairline shadow-soft-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="serif-display text-card-title text-navy">
                    {r.title}
                  </h3>
                  <p className="text-xs text-navy-muted leading-relaxed mt-2">
                    {r.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-hairline text-[11px] font-semibold text-primary flex items-center gap-1.5">
                  <CheckCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>{r.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Audit Protocol Card */}
        <div className="mt-10 max-w-6xl mx-auto overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#172B5C_0%,#263F96_70%,#087E87_130%)] text-white p-6 sm:p-8 border border-hairline-dark shadow-soft-lg">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                Data Verification Standard
              </span>
              <h4 className="serif-display text-card-title font-normal text-white">
                MMG Institutional Review Process
              </h4>
              <p className="text-xs text-blue-200/80 leading-relaxed max-w-xl">
                Every college fee schedule undergoes secondary verification by our legal and academic auditing desk prior to publishing. Records carry applied academic year, auditor signature, and source URL.
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 px-4 py-3 border border-white/15 text-xs text-blue-100 shrink-0">
              <div className="text-[10px] text-blue-300 uppercase tracking-wide">Last Repository Audit</div>
              <div className="font-semibold text-white mt-0.5">15 February 2026</div>
              <div className="text-[10px] text-emerald-400 mt-0.5">● 100% Verified Records</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
