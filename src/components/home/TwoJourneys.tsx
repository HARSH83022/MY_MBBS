'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, Globe, ArrowRight, CheckCircle2, Eye } from 'lucide-react';

export default function TwoJourneys() {
  const focusCountryOnGlobe = (countryId: string) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('mmg-focus-country', { detail: countryId }));
    }
  };

  return (
    <section className="relative overflow-hidden py-12 sm:py-14 bg-[#F4F7FC] dark:bg-[#030816]">
      <div className="absolute right-[-120px] top-20 h-72 w-72 rounded-full bg-[#18A6B3]/10 blur-3xl" />
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-2.5 mb-8 sm:mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Balanced Decision Making
          </span>
          <h2 className="serif-display text-section-title text-navy">
            One goal. <span className="serif-italic text-primary">Two possible journeys.</span>
          </h2>
          <p className="text-sm sm:text-base text-navy-muted leading-relaxed">
            We treat MBBS in India and MBBS Abroad with equal analytical depth, weighing total costs, bond regulations, and clinical exposure.
          </p>
        </div>

        {/* Two Equal Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Journey 1: India */}
          <div className="premium-card group relative overflow-hidden bg-white dark:bg-[#070f24] p-0 flex flex-col justify-between">
            <div className="h-44 bg-[linear-gradient(135deg,#EAF0FF_0%,#C9D9F5_100%)] relative overflow-hidden">
              <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(38,63,150,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(38,63,150,.12)_1px,transparent_1px)] [background-size:24px_24px]" />
              <div className="absolute bottom-[-30px] left-8 h-32 w-32 rounded-full bg-white/70 border-[12px] border-white/40" />
              <div className="absolute bottom-5 right-8 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-soft-md">
                <div className="text-[10px] font-bold uppercase tracking-wider text-primary">Public & private</div>
                <div className="mt-1 text-sm font-bold text-navy">Quota-led admission planning</div>
              </div>
            </div>
            <div className="p-7 sm:p-8">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-[#18A6B3] to-primary/20" />
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Compass className="h-6 w-6" />
                </div>
                <button
                  onClick={() => focusCountryOnGlobe('india')}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-tint-subtle hover:bg-primary hover:text-white text-navy border border-hairline transition-all flex items-center gap-1.5"
                  title="Rotate 3D Globe to India"
                >
                  <Eye className="h-3 w-3 text-primary group-hover:text-white" />
                  <span>View on 3D Globe</span>
                </button>
              </div>

              <div>
                <h3 className="serif-display text-card-title text-navy">
                  MBBS in India
                </h3>
                <p className="text-xs font-medium text-primary mt-1">
                  State & All India Quota Navigation
                </p>
              </div>

              <ul className="space-y-3.5 text-xs text-navy leading-relaxed">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>De-mystifying State Quota (85%) vs AIQ (15%) category cutoffs</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Auditing mandatory state service bonds (1–5 yrs) & penalty clauses</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Verified private college fee regulatory orders & hidden caution deposits</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 mt-6 border-t border-hairline flex items-center justify-between">
              <Link
                href="/mbbs-in-india"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover group-hover:translate-x-1 transition-all"
              >
                <span>Explore Indian Medical Colleges</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            </div>
          </div>

          {/* Journey 2: Abroad */}
          <div className="premium-card group relative overflow-hidden bg-white dark:bg-[#070f24] p-0 flex flex-col justify-between">
            <div className="h-44 bg-[linear-gradient(135deg,#DDF5F3_0%,#C6DCEB_55%,#EFE1F1_100%)] relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-around px-8 text-[42px] opacity-80" aria-hidden="true">
                <span>🇷🇺</span><span>🇬🇪</span><span>🇰🇿</span><span>🇺🇿</span>
              </div>
              <div className="absolute bottom-5 left-8 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-soft-md">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#087E87]">International route</div>
                <div className="mt-1 text-sm font-bold text-navy">Recognition & total-cost review</div>
              </div>
            </div>
            <div className="p-7 sm:p-8">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#18A6B3] via-[#8E168C] to-primary/20" />
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#081226]/10 text-navy">
                  <Globe className="h-6 w-6" />
                </div>
                <button
                  onClick={() => focusCountryOnGlobe('kazakhstan')}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-tint-subtle hover:bg-navy hover:text-white text-navy border border-hairline transition-all flex items-center gap-1.5"
                  title="Rotate 3D Globe to Foreign Medical Hubs"
                >
                  <Eye className="h-3 w-3 text-navy group-hover:text-white" />
                  <span>View on 3D Globe</span>
                </button>
              </div>

              <div>
                <h3 className="serif-display text-card-title text-navy">
                  MBBS Abroad
                </h3>
                <p className="text-xs font-medium text-primary mt-1">
                  NMC 2021 Gazette & NEXT Pathways
                </p>
              </div>

              <ul className="space-y-3.5 text-xs text-navy leading-relaxed">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Strict 54-month course + 12-month internship verification</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Transparent total costs: original currency + dated INR benchmark</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>English-medium curriculum, FMGE/NEXT clinical focus, on-campus Indian mess</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 mt-6 border-t border-hairline flex items-center justify-between">
              <Link
                href="/mbbs-abroad"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-primary group-hover:translate-x-1 transition-all"
              >
                <span>Explore Abroad Medical Colleges</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
