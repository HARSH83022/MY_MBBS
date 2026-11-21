'use client';

import React from 'react';
import statsData from '@/data/stats.json';
import { Globe2, Users, CheckCircle, UserCheck } from 'lucide-react';

export default function StatsStrip() {
  const stats = [
    {
      metric: statsData.destinationsCount, // "5+"
      label: 'Destinations',
      desc: 'India & vetted global medical hubs',
      icon: Globe2,
    },
    {
      metric: statsData.familiesGuided, // "300+"
      label: 'Families Guided',
      desc: 'With zero misinformation since inception',
      icon: Users,
    },
    {
      metric: statsData.admissionsProcessed, // "100+"
      label: 'Admissions Processed',
      desc: 'Direct regulatory counselling compliance',
      icon: CheckCircle,
    },
    {
      metric: statsData.guidanceRatio, // "1:1"
      label: '1:1 Guidance',
      desc: 'Personalized counsellor session with parent & child',
      icon: UserCheck,
    },
  ];

  return (
    <section className="relative overflow-hidden border-y border-hairline bg-white py-10 dark:bg-[#111C32]">
      <div className="absolute -left-24 top-0 h-40 w-40 rounded-full bg-primary/5 blur-3xl" />
      <div className="container mx-auto">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Our guidance at a glance</span>
            <p className="mt-1 text-sm text-navy-muted">Verified experience, personal attention and clear next steps.</p>
          </div>
          <span className="text-xs font-semibold text-emerald-700">Client-verified statistics</span>
        </div>
        <div className="grid grid-cols-2 overflow-hidden rounded-[28px] border border-hairline bg-tint-subtle/50 md:grid-cols-4 dark:bg-[#0A1325]">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            const accents = [
              'bg-primary/10 text-primary',
              'bg-[#16A6B2]/10 text-[#087E87]',
              'bg-[#8E168A]/10 text-[#8E168A]',
              'bg-[#FFC107]/20 text-[#9A7200]',
            ];
            const cardAccents = [
              'from-primary/20',
              'from-[#16A6B2]/25',
              'from-[#8E168A]/20',
              'from-[#FFC107]/35',
            ];
            return (
              <div
                key={idx}
                className="group relative flex min-h-[170px] flex-col items-start overflow-hidden border-b border-r border-hairline/70 p-5 text-left transition-colors duration-300 last:border-r-0 hover:bg-white md:p-6 dark:hover:bg-[#111C32]"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${cardAccents[idx]} to-transparent`} />
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${accents[idx]} dark:bg-[#16243B]`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-sans text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
                    {item.metric}
                  </span>
                  <h4 className="text-sm font-semibold text-navy mt-1">
                    {item.label}
                  </h4>
                  <p className="text-xs text-navy-muted mt-0.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
