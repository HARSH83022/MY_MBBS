'use client';

import React from 'react';
import { UserCheck, Building, FileCheck2, PlaneTakeoff } from 'lucide-react';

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
    <section className="py-20 bg-ground">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Methodical Framework
          </span>
          <h2 className="serif-display text-3xl sm:text-4xl md:text-5xl text-navy">
            The Four-Step MMG Journey
          </h2>
          <p className="text-sm sm:text-base text-navy-muted leading-relaxed">
            How we guide your family from initial confusion to comfortable day-one campus arrival.
          </p>
        </div>

        {/* 4 Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="relative rounded-3xl border border-hairline bg-white dark:bg-[#070f24] p-6 shadow-soft-sm hover-lift flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="serif-display text-3xl font-light text-primary/60">
                      {s.num}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-tint-subtle text-primary border border-hairline">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="serif-display text-xl text-navy">
                    {s.title}
                  </h3>
                  <p className="text-xs text-navy-muted leading-relaxed mt-2">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-hairline">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-navy-muted">
                    Phase {idx + 1} Milestone
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
