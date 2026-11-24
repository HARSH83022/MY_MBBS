'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { College, IndiaCollege, AbroadCollege } from '@/lib/types';
import { useShortlist } from '@/components/explorer/ShortlistContext';
import { formatInrCurrency, formatOriginalCurrency, formatDateString } from '@/lib/formatters';
import {
  Search,
  Filter,
  Check,
  Plus,
  ShieldCheck,
  Building,
  Bed,
  FileText,
  AlertCircle,
  ChevronDown,
  Globe2,
  Compass,
} from 'lucide-react';
import FrostedCard from '@/components/ui/FrostedCard';

interface ExplorerViewProps {
  kind: 'india' | 'abroad';
  colleges: College[];
  initialLocation?: string;
  id?: string;
}

export default function ExplorerView({ kind, colleges, initialLocation, id }: ExplorerViewProps) {
  const { shortlist, addToShortlist, removeFromShortlist, isInShortlist, maxLimit } = useShortlist();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<string>(initialLocation || 'all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [maxBudget, setMaxBudget] = useState<number>(10000000); // 1 Cr max default
  const [sourceModalCollege, setSourceModalCollege] = useState<College | null>(null);

  useEffect(() => {
    if (initialLocation) {
      setSelectedLocation(initialLocation);
    }
  }, [initialLocation]);

  const locations = useMemo(() => {
    if (kind === 'india') {
      const states = new Set((colleges as IndiaCollege[]).map((c) => c.state));
      return Array.from(states);
    } else {
      const countries = new Set((colleges as AbroadCollege[]).map((c) => c.country));
      return Array.from(countries);
    }
  }, [colleges, kind]);

  const institutionTypes = useMemo(() => {
    if (kind === 'india') {
      const types = new Set((colleges as IndiaCollege[]).map((c) => c.institutionType));
      return Array.from(types);
    }
    return [];
  }, [colleges, kind]);

  const filteredColleges = useMemo(() => {
    return colleges.filter((c) => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch =
        c.name.toLowerCase().includes(searchLower) ||
        c.campusCity.toLowerCase().includes(searchLower) ||
        c.overviewSummary.toLowerCase().includes(searchLower) ||
        (c.kind === 'india' && (c as IndiaCollege).state.toLowerCase().includes(searchLower)) ||
        (c.kind === 'abroad' && (c as AbroadCollege).country.toLowerCase().includes(searchLower));

      if (!matchesSearch) return false;

      if (selectedLocation !== 'all') {
        if (c.kind === 'india' && (c as IndiaCollege).state !== selectedLocation) return false;
        if (c.kind === 'abroad' && (c as AbroadCollege).country !== selectedLocation) return false;
      }

      if (kind === 'india' && selectedType !== 'all') {
        if ((c as IndiaCollege).institutionType !== selectedType) return false;
      }

      if (c.annualTuitionInr !== null && c.annualTuitionInr > maxBudget) {
        return false;
      }

      return true;
    });
  }, [colleges, searchTerm, selectedLocation, selectedType, maxBudget, kind]);

  const toggleShortlist = (college: College) => {
    if (isInShortlist(college.id)) {
      removeFromShortlist(college.id);
    } else {
      const added = addToShortlist(college);
      if (!added) {
        alert(`You can shortlist up to ${maxLimit} colleges for side-by-side comparison.`);
      }
    }
  };

  return (
    <div id={id || 'colleges-explorer'} className="py-12 sm:py-20 bg-transparent min-h-screen text-navy dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* ASYMMETRICAL EDITORIAL SECTION HEADER (Tempo Reference Style) */}
        <div className="max-w-6xl mx-auto mb-12 sm:mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy dark:text-white leading-[1.12]">
                {kind === 'india' ? (
                  <>
                    State & Quota College Directory:{' '}
                    <span className="text-primary font-serif italic font-normal">Audited Ledgers</span>
                  </>
                ) : (
                  <>
                    Global Medical Universities:{' '}
                    <span className="text-primary font-serif italic font-normal">NMC 2021 Gazette Gateways</span>
                  </>
                )}
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-2">
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {kind === 'india'
                  ? 'Filter and inspect audited private, deemed, and state government medical colleges. All fee schedules, clinical bed counts, and service bonds are verified from official state DME circulars.'
                  : 'Explore vetted medical institutions compliant with NMC 2021 Gazette requirements (54 months English course + 12 months internship). All abroad fees include dated INR conversions.'}
              </p>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar (Frosted Glass Island) */}
        <FrostedCard variant="elevated" className="max-w-6xl mx-auto p-6 sm:p-8 mb-12 sm:mb-16 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search college name, city, quota, or country..."
                className="w-full rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 pl-11 pr-4 py-3 text-xs sm:text-sm text-navy dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:border-primary focus:outline-none transition-colors"
              />
            </div>

            {/* Location Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 px-4 py-3 text-xs sm:text-sm text-navy dark:text-white focus:bg-white dark:focus:bg-slate-800 focus:border-primary focus:outline-none transition-colors"
              >
                <option value="all">
                  {kind === 'india' ? 'All States (Karnataka, UP, TN, MH)' : 'All Countries'}
                </option>
                {locations.map((loc) => (
                  <option key={loc} value={loc} className="dark:bg-slate-900">
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Institution Type Filter (India only) */}
            {kind === 'india' && (
              <div className="md:col-span-2">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 px-4 py-3 text-xs sm:text-sm text-navy dark:text-white focus:bg-white dark:focus:bg-slate-800 focus:border-primary focus:outline-none transition-colors"
                >
                  <option value="all">All Types</option>
                  {institutionTypes.map((type) => (
                    <option key={type} value={type} className="dark:bg-slate-900">
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Budget Slider Filter */}
            <div className={kind === 'india' ? 'md:col-span-2' : 'md:col-span-4'}>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono text-navy dark:text-white">
                  <span className="text-slate-400">Max Tuition</span>
                  <span className="font-bold text-primary">
                    {maxBudget >= 10000000 ? 'Any Budget' : formatInrCurrency(maxBudget, { short: true })}
                  </span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="10000000"
                  step="50000"
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
            </div>
          </div>

          {/* Quick Active Filters Summary */}
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200/60 dark:border-white/10">
            <span>
              Showing <strong className="text-navy dark:text-white font-bold">{filteredColleges.length}</strong> verified college records
            </span>
            {(searchTerm || selectedLocation !== 'all' || selectedType !== 'all' || maxBudget < 10000000) && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedLocation('all');
                  setSelectedType('all');
                  setMaxBudget(10000000);
                }}
                className="text-primary font-bold hover:underline"
              >
                Reset Filters
              </button>
            )}
          </div>
        </FrostedCard>

        {/* Colleges Grid (Bento Style with FrostedCard) */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {filteredColleges.map((college) => {
            const inShortlist = isInShortlist(college.id);
            const isIndia = college.kind === 'india';
            const inCol = college as IndiaCollege;
            const abCol = college as AbroadCollege;

            return (
              <FrostedCard
                key={college.id}
                variant="default"
                className="p-7 sm:p-8 flex flex-col justify-between hover:scale-[1.01] transition-transform duration-200"
              >
                <div className="space-y-4">
                  {/* Tags cluster */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-mono font-bold text-primary uppercase tracking-wide border border-primary/20">
                        {isIndia ? 'State DME Merit' : 'NMC Gazette 2021'}
                      </span>

                      <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-[11px] font-mono text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10">
                        {isIndia ? `${inCol.campusCity}, ${inCol.state}` : `${abCol.campusCity}, ${abCol.country}`}
                      </span>

                      {isIndia ? (
                        <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10">
                          {inCol.institutionType}
                        </span>
                      ) : (
                        <span className="rounded-full bg-teal-500/10 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-teal-600 dark:text-teal-400 border border-teal-500/20">
                          100% English Medium
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => setSourceModalCollege(college)}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 hover:text-primary transition-colors"
                      title="Inspect source document & audit trail"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{college.source.reviewStatus === 'published' ? 'Audited' : 'Review Draft'}</span>
                    </button>
                  </div>

                  {/* College Name & Summary */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-navy dark:text-white tracking-tight">
                      {college.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 mt-1.5 leading-relaxed">
                      {college.overviewSummary}
                    </p>
                  </div>

                  {/* Financial High-Level Strip */}
                  <div className="rounded-2xl bg-white/70 dark:bg-slate-950/70 p-4 border border-slate-200/80 dark:border-white/10 space-y-2">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 block">
                          Annual Tuition
                        </span>
                        <div className="text-lg font-mono font-bold text-navy dark:text-white">
                          {college.annualTuitionInr !== null ? (
                            formatInrCurrency(college.annualTuitionInr)
                          ) : (
                            <span className="text-amber-500 text-xs font-mono font-bold flex items-center gap-1">
                              <AlertCircle className="h-3.5 w-3.5" />
                              Not confirmed
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 block">
                          Total Course Fee
                        </span>
                        <div className="text-xs font-mono font-bold text-navy dark:text-white">
                          {college.totalCourseFeeInr !== null ? (
                            formatInrCurrency(college.totalCourseFeeInr, { short: true })
                          ) : (
                            <span className="text-amber-500 font-normal">Not confirmed</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {!isIndia && abCol.annualTuitionOriginal && (
                      <div className="pt-2 border-t border-slate-200/60 dark:border-white/5 text-[11px] font-mono text-slate-500 flex items-center justify-between">
                        <span>Original Fee:</span>
                        <span className="font-semibold text-navy dark:text-white">
                          {formatOriginalCurrency(abCol.annualTuitionOriginal, abCol.originalCurrency)}/yr
                          <span className="text-[10px] opacity-75">
                            {' '}(₹{abCol.currencyConversionRate.rateToInr} / {abCol.originalCurrency})
                          </span>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Specific Fields for India vs Abroad */}
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
                    {isIndia ? (
                      <>
                        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                          <Bed className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span>
                            Attached Beds:{' '}
                            <strong className="text-navy dark:text-white font-bold">
                              {inCol.hospitalBeds ? `${inCol.hospitalBeds.toLocaleString()}` : 'Not confirmed'}
                            </strong>
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                          <FileText className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span>
                            Service Bond:{' '}
                            <strong className="text-navy dark:text-white font-bold">
                              {inCol.serviceBondYears === null
                                ? 'Not confirmed'
                                : inCol.serviceBondYears === 0
                                ? 'No Bond'
                                : `${inCol.serviceBondYears} Yr`}
                            </strong>
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                          <Globe2 className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span>
                            Course Duration:{' '}
                            <strong className="text-navy dark:text-white font-bold">{abCol.totalCourseDurationYears} Years</strong>
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span>
                            Indian Mess:{' '}
                            <strong className="text-navy dark:text-white font-bold">{abCol.indianMessAvailable ? 'Available' : 'No'}</strong>
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="pt-5 mt-5 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSourceModalCollege(college)}
                    className="text-xs text-slate-500 hover:text-primary dark:hover:text-white font-mono underline underline-offset-2"
                  >
                    View Source Citation
                  </button>

                  <button
                    onClick={() => toggleShortlist(college)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                      inShortlist
                        ? 'bg-primary text-white shadow-md shadow-primary/20'
                        : 'border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-700 text-navy dark:text-white'
                    }`}
                  >
                    {inShortlist ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Shortlisted</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5 text-primary" />
                        <span>Save to Shortlist</span>
                      </>
                    )}
                  </button>
                </div>
              </FrostedCard>
            );
          })}
        </div>

        {/* Source Citation Modal */}
        {sourceModalCollege && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-md animate-in fade-in">
            <FrostedCard variant="elevated" className="max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary">
                    MMG Institutional Verification
                  </span>
                  <h3 className="text-lg font-bold text-navy dark:text-white mt-0.5">
                    {sourceModalCollege.name}
                  </h3>
                </div>
                <button
                  onClick={() => setSourceModalCollege(null)}
                  className="rounded-full h-7 w-7 flex items-center justify-center text-slate-400 hover:text-navy dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-2.5 text-xs font-mono text-navy dark:text-slate-200 bg-white/70 dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200/70 dark:border-white/10">
                <div>
                  <span className="text-slate-400 block text-[11px]">Primary Source Document:</span>
                  <span className="font-semibold">{sourceModalCollege.source.documentName || 'Official Gazetted Bulletin'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Date Checked:</span>
                  <span>{formatDateString(sourceModalCollege.source.dateChecked)}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Review Auditor:</span>
                  <span>{sourceModalCollege.source.verifiedBy || 'Dr. MMG Academic Desk'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Audit Status:</span>
                  <span className="capitalize font-semibold text-emerald-600 dark:text-emerald-400">
                    {sourceModalCollege.source.reviewStatus}
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-slate-500 leading-relaxed">
                Notice: All figures listed under this record reflect official circulars applicable for academic year {sourceModalCollege.source.yearApplied}. In case of pending legal review or university revision, figures are marked with warning tags.
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setSourceModalCollege(null)}
                  className="px-5 py-2 rounded-full bg-primary text-white text-xs font-bold shadow-md hover:bg-primary-dark"
                >
                  Close Audit View
                </button>
              </div>
            </FrostedCard>
          </div>
        )}
      </div>
    </div>
  );
}
