'use client';

import React, { useState } from 'react';
import alertsData from '@/data/exam-alerts.json';
import { ExamAlert } from '@/lib/types';
import { Bell, ExternalLink, ChevronRight, X } from 'lucide-react';

export default function ExamAlertRibbon() {
  const [alerts] = useState<ExamAlert[]>(alertsData as ExamAlert[]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || alerts.length === 0) return null;

  const currentAlert = alerts[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % alerts.length);
  };

  return (
    <aside
      aria-label="Exam and Counselling Alert"
      className="relative z-30 w-full bg-primary text-white py-2 px-4 shadow-sm border-b border-primary-hover/30"
    >
      <div className="container mx-auto flex items-center justify-between gap-3 text-xs font-semibold">
        <div className="flex items-center gap-2.5 overflow-hidden">
          {/* Pulsing Pill */}
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
            <Bell className="h-3 w-3 text-white animate-pulse" />
            Live Advisory
          </span>

          {/* Alert Title & Source */}
          <div className="flex items-center gap-2 truncate">
            <span className="truncate">{currentAlert.title}</span>
            <span className="hidden md:inline-block text-[11px] text-white/80">
              — {currentAlert.sourceName} ({currentAlert.date})
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={currentAlert.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 text-[11px] text-white/90 underline underline-offset-2 hover:text-white"
          >
            <span>Read notice</span>
            <ExternalLink className="h-3 w-3" />
          </a>

          {alerts.length > 1 && (
            <button
              onClick={handleNext}
              className="flex items-center gap-1 rounded bg-white/15 px-1.5 py-0.5 text-[10px] text-white hover:bg-white/25 transition-colors"
              title="Next alert"
            >
              <span>{currentIndex + 1}/{alerts.length}</span>
              <ChevronRight className="h-3 w-3" />
            </button>
          )}

          <button
            onClick={() => setDismissed(true)}
            className="p-1 hover:bg-white/15 rounded transition-colors"
            aria-label="Dismiss exam alert ribbon"
          >
            <X className="h-3.5 w-3.5 text-white" />
          </button>
        </div>
      </div>
    </aside>
  );
}
