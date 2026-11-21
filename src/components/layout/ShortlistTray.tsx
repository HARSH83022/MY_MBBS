'use client';

import React from 'react';
import { useShortlist } from '@/components/explorer/ShortlistContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Scale, Trash2, X, ArrowRight } from 'lucide-react';

export default function ShortlistTray() {
  const { shortlist, removeFromShortlist, clearShortlist, maxLimit } = useShortlist();
  const pathname = usePathname();

  if (shortlist.length === 0) return null;

  // On homepage, render as an elegant, non-intrusive floating pill docked at the bottom-left
  // so it NEVER blocks the 3D Earth centerpiece!
  const isHomePage = pathname === '/';

  if (isHomePage) {
    return (
      <div className="fixed bottom-6 left-6 z-40 animate-in fade-in slide-in-from-bottom-4 duration-300">
        <div className="rounded-full bg-navy/95 border border-hairline-dark/80 px-4 py-2.5 shadow-soft-xl backdrop-blur-xl text-white flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white font-bold">
            <Scale className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-semibold text-blue-100">
            Shortlist: <strong className="text-white">{shortlist.length}</strong>/{maxLimit}
          </span>
          <Link
            href="/compare"
            className="btn-signal flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold shadow-soft-sm active:scale-95"
          >
            <span>Compare</span>
            <ArrowRight className="h-3.5 w-3.5 text-white" />
          </Link>
          <button
            onClick={clearShortlist}
            className="text-blue-300/70 hover:text-white p-1 rounded transition-colors"
            title="Clear shortlist"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
    );
  }

  // Full tray for /mbbs-in-india, /mbbs-abroad, /compare
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-4xl animate-in fade-in slide-in-from-bottom-6 duration-300">
      <div className="rounded-3xl bg-navy/95 border border-hairline-dark/80 p-3.5 sm:p-4 shadow-soft-xl backdrop-blur-xl text-white">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Left summary */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white font-bold">
                <Scale className="h-4 w-4" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                  Shortlist ({shortlist.length}/{maxLimit})
                </span>
                <p className="text-[11px] text-blue-300/70">
                  Ready for side-by-side fee & regulatory audit
                </p>
              </div>
            </div>

            <button
              onClick={clearShortlist}
              className="text-xs text-blue-300 hover:text-white flex items-center gap-1 sm:ml-2"
              title="Clear all shortlisted colleges"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Clear All</span>
            </button>
          </div>

          {/* Mid list chips */}
          <div className="flex flex-wrap items-center gap-2 max-w-full overflow-x-auto py-1">
            {shortlist.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-2 rounded-xl bg-white/10 px-2.5 py-1 text-xs border border-white/15"
              >
                <span className="truncate max-w-[140px] font-medium text-blue-100">
                  {c.shortName || c.name}
                </span>
                <button
                  onClick={() => removeFromShortlist(c.id)}
                  className="text-blue-300 hover:text-white hover:bg-white/20 rounded p-0.5 transition-colors"
                  aria-label={`Remove ${c.name} from shortlist`}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>

          {/* Right Compare CTA */}
          <div className="w-full sm:w-auto shrink-0">
            <Link
              href="/compare"
              className="btn-signal flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-soft-sm active:scale-95"
            >
              <span>Compare Now</span>
              <ArrowRight className="h-4 w-4 text-white" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
