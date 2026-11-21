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
    <section className="py-12 border-y border-hairline bg-white dark:bg-[#111C32] transition-colors duration-300">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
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
                className="group relative flex min-h-[165px] flex-col items-center overflow-hidden rounded-2xl border border-hairline/80 bg-tint-subtle/55 p-5 text-center shadow-soft-sm transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-primary/20 md:items-start md:text-left"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${cardAccents[idx]} to-transparent`} />
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${accents[idx]} dark:bg-[#16243B]`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-sans text-4xl sm:text-5xl font-semibold tracking-tight text-navy">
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
