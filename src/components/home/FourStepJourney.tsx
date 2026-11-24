'use client';

import React from 'react';
import { Route, UserCheck, Building, FileCheck2, PlaneTakeoff } from 'lucide-react';

export default function FourStepJourney() {
  const steps = [
    {
      num: '01',
      title: 'Profile Assessment',
      desc: 'Detailed review of academic background, budget parameters, and state eligibility rules without pressurizing for commitments.',
      icon: UserCheck,
    },
    {
      num: '02',
      title: 'University Selection',
      desc: 'Evidence-backed shortlisting comparing patient footfall, clinical bed count, NMC gazette compliance, and exact fee schedules.',
      icon: Building,
    },
    {
      num: '03',
      title: 'Hassle-free Admission',
      desc: 'Meticulous guidance through state/MCC choice filling or international embassy documentation, visa apostille, and verified fee receipts.',
      icon: FileCheck2,
    },
    {
      num: '04',
      title: 'Beyond Admission',
      desc: 'Airport reception, hostel allocation support, academic roadmap planning, and ongoing NEXT-1 / FMGE exam preparation strategy.',
      icon: PlaneTakeoff,
    },
  ];

  return (
    <section className="relative overflow-hidden py-12 sm:py-14 bg-tint-subtle/45 dark:bg-[#050D1A]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mx-auto mb-8 sm:mb-10 max-w-3xl text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-primary shadow-soft-sm dark:bg-[#0B1B32]">
            <Route className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Methodical Framework</span>
          </div>
          <h2 className="serif-display text-section-title text-navy">
            The Four-Step MMG Journey
          </h2>
          <p className="text-sm sm:text-base text-navy-muted leading-relaxed">
            How we guide your family from initial confusion to comfortable day-one campus arrival.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="relative">
            <div className="absolute bottom-8 left-[29px] top-8 w-px bg-gradient-to-b from-[#18A6B3] via-primary/70 to-[#8E168C]/50 sm:left-[37px]" />
            <div className="space-y-5">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                const accent = idx === 0 ? '#0845B5' : idx === 1 ? '#18A6B3' : idx === 2 ? '#283F98' : '#8E168C';
                return (
                  <article
                    key={step.num}
                    className="group relative grid grid-cols-[60px_1fr] gap-4 sm:grid-cols-[76px_1fr] sm:gap-6"
                  >
                    <div className="relative z-10 flex justify-center pt-7">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-tint-subtle bg-white text-primary shadow-soft-md transition-transform duration-300 group-hover:scale-105 dark:border-[#050D1A] dark:bg-[#10233D]"
                        style={{ color: accent }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="relative overflow-hidden rounded-3xl border border-hairline bg-white p-5 shadow-soft-sm transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-soft-lg dark:bg-[#0B1B32] sm:p-7">
                      <span className="pointer-events-none absolute -right-1 top-1 font-sans text-[5.5rem] font-light leading-none text-primary/[0.055]" aria-hidden="true">
                        {step.num}
                      </span>
                      <div className="relative z-10">
                        <div className="mb-3 flex items-center gap-3">
                          <span className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: accent }}>
                            Step {step.num}
                          </span>
                          <span className="h-px w-8" style={{ backgroundColor: accent }} />
                        </div>
                        <h3 className="serif-display text-card-title text-navy pr-16">
                          {step.title}
                        </h3>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-muted">
                          {step.desc}
                        </p>
                        <div className="mt-5 border-t border-hairline pt-4">
                          <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full ring-4 ring-primary/10" style={{ backgroundColor: accent }} />
                            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-muted">
                              Phase {idx + 1} Milestone
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
