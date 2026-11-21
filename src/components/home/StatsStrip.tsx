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
    <section className="py-12 border-y border-hairline bg-ground dark:bg-[#050c1e] transition-colors duration-300">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center md:items-start text-center md:text-left space-y-2 p-2"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-tint-subtle dark:bg-[#0c1a38] text-primary border border-hairline">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <span className="serif-display text-4xl sm:text-5xl font-normal tracking-tight text-navy">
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
