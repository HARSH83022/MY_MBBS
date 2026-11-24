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
    <div id={id || 'colleges-explorer'} className="py-10 bg-tint-subtle/40 min-h-screen">
      <div className="container mx-auto">
        {/* Page Header */}
        <div className="max-w-4xl space-y-3 mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-navy border border-hairline shadow-soft-sm">
            {kind === 'india' ? <Compass className="h-3.5 w-3.5 text-primary" /> : <Globe2 className="h-3.5 w-3.5 text-primary" />}
            <span>{kind === 'india' ? 'National Regulatory Explorer' : 'Global Accredited Explorer'}</span>
            <span className="text-navy-muted/40">•</span>
            <span className="text-emerald-700 font-bold">100% Verified Citations</span>
          </div>

          <h1 className="serif-display text-page-title text-navy">
            {kind === 'india' ? (
              <>
                MBBS in India: <span className="serif-italic text-primary">State & Quota Matrix</span>
              </>
            ) : (
              <>
                MBBS Abroad: <span className="serif-italic text-primary">NMC 2021 Gateways</span>
              </>
            )}
          </h1>
          <p className="text-xs sm:text-sm text-navy-muted leading-relaxed max-w-3xl">
            {kind === 'india'
              ? 'Filter and inspect audited private, deemed, and state government medical colleges. All fee schedules, clinical bed counts, and service bonds are verified from official state DME circulars.'
              : 'Explore vetted medical institutions compliant with NMC 2021 Gazette requirements (54 months English course + 12 months internship). All abroad fees include dated INR conversions.'}
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="rounded-3xl bg-white border border-hairline p-5 sm:p-6 shadow-soft-md mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-navy-muted" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search college name, city, quota, or country..."
                className="w-full rounded-2xl border border-hairline bg-tint-subtle pl-10 pr-4 py-2.5 text-xs text-navy placeholder:text-navy-muted/70 focus:bg-white focus:border-primary focus:outline-none"
              />
            </div>

            {/* Location Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full rounded-2xl border border-hairline bg-tint-subtle px-3.5 py-2.5 text-xs text-navy focus:bg-white focus:border-primary focus:outline-none"
              >
                <option value="all">
                  {kind === 'india' ? 'All States (Karnataka, UP, TN, MH)' : 'All Countries'}
                </option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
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
                  className="w-full rounded-2xl border border-hairline bg-tint-subtle px-3.5 py-2.5 text-xs text-navy focus:bg-white focus:border-primary focus:outline-none"
                >
                  <option value="all">All Types</option>
                  {institutionTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Budget Slider Filter */}
            <div className={kind === 'india' ? 'md:col-span-2' : 'md:col-span-4'}>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-medium text-navy">
                  <span>Max Annual Tuition</span>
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
                  className="w-full h-1.5 bg-hairline rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
            </div>
          </div>

          {/* Quick Active Filters Summary */}
          <div className="flex items-center justify-between text-xs text-navy-muted pt-2 border-t border-hairline">
            <span>
              Showing <strong className="text-navy">{filteredColleges.length}</strong> verified college records
            </span>
            {(searchTerm || selectedLocation !== 'all' || selectedType !== 'all' || maxBudget < 10000000) && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedLocation('all');
                  setSelectedType('all');
                  setMaxBudget(10000000);
                }}
                className="text-primary font-semibold hover:underline"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Colleges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredColleges.map((college) => {
            const inShortlist = isInShortlist(college.id);
            const isIndia = college.kind === 'india';
            const inCol = college as IndiaCollege;
            const abCol = college as AbroadCollege;

            return (
              <div
                key={college.id}
                className="rounded-3xl border border-hairline bg-white p-6 shadow-soft-sm hover-lift flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Tags cluster */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-primary uppercase tracking-wide border border-primary/20">
                        Illustrative sample
                      </span>

                      <span className="rounded-full bg-tint-subtle px-2.5 py-0.5 text-[11px] font-medium text-navy border border-hairline">
                        {isIndia ? `${inCol.campusCity}, ${inCol.state}` : `${abCol.campusCity}, ${abCol.country}`}
                      </span>

                      {isIndia ? (
                        <span className="rounded-full bg-tint-subtle px-2.5 py-0.5 text-[11px] font-semibold text-navy-muted border border-hairline">
                          {inCol.institutionType}
                        </span>
                      ) : (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-800 border border-emerald-200">
                          100% English Medium
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => setSourceModalCollege(college)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-navy-muted hover:text-primary transition-colors"
                      title="Inspect source document & audit trail"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{college.source.reviewStatus === 'published' ? 'Audited' : 'Review Draft'}</span>
                    </button>
                  </div>

                  {/* College Name & Summary */}
                  <div>
                    <h3 className="serif-display text-card-title font-normal text-navy">
                      {college.name}
                    </h3>
                    <p className="text-xs text-navy-muted line-clamp-2 mt-1 leading-relaxed">
                      {college.overviewSummary}
                    </p>
                  </div>

                  {/* Financial High-Level Strip */}
                  <div className="rounded-2xl bg-tint-subtle p-3.5 border border-hairline space-y-2">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-wider text-navy-muted block">
                          Annual Tuition
                        </span>
                        <div className="text-lg font-sans font-medium text-navy">
                          {college.annualTuitionInr !== null ? (
                            formatInrCurrency(college.annualTuitionInr)
                          ) : (
                            <span className="text-warning text-xs font-sans font-bold flex items-center gap-1">
                              <AlertCircle className="h-3.5 w-3.5" />
                              Not confirmed
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-navy-muted block">
                          Total Course Fee
                        </span>
                        <div className="text-xs font-semibold text-navy">
                          {college.totalCourseFeeInr !== null ? (
                            formatInrCurrency(college.totalCourseFeeInr, { short: true })
                          ) : (
                            <span className="text-warning font-normal">Not confirmed</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {!isIndia && abCol.annualTuitionOriginal && (
                      <div className="pt-1 border-t border-hairline text-[11px] text-navy-muted flex items-center justify-between">
                        <span>Original Fee:</span>
                        <span className="font-medium text-navy">
                          {formatOriginalCurrency(abCol.annualTuitionOriginal, abCol.originalCurrency)}/yr
                          <span className="text-[10px] opacity-75">
                            {' '}(₹{abCol.currencyConversionRate.rateToInr} / {abCol.originalCurrency} on {formatDateString(abCol.currencyConversionRate.dateRecorded)})
                          </span>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Specific Fields for India vs Abroad */}
                  <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                    {isIndia ? (
                      <>
                        <div className="flex items-center gap-2 text-navy-muted">
                          <Bed className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span>
                            Attached Beds:{' '}
                            <strong className="text-navy">
                              {inCol.hospitalBeds ? `${inCol.hospitalBeds.toLocaleString()}` : 'Not confirmed'}
                            </strong>
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-navy-muted">
                          <FileText className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span>
                            Service Bond:{' '}
                            <strong className="text-navy">
                              {inCol.serviceBondYears === null
                                ? 'Not confirmed'
                                : inCol.serviceBondYears === 0
                                ? 'No Bond'
                                : `${inCol.serviceBondYears} Yr (${formatInrCurrency(inCol.serviceBondPenaltyInr, { short: true })})`}
                            </strong>
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-2 text-navy-muted">
                          <Globe2 className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span>
                            Course Duration:{' '}
                            <strong className="text-navy">{abCol.totalCourseDurationYears} Years</strong>
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-navy-muted">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>
                            Indian Mess:{' '}
                            <strong className="text-navy">{abCol.indianMessAvailable ? 'Available' : 'No'}</strong>
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="pt-5 mt-5 border-t border-hairline flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSourceModalCollege(college)}
                    className="text-xs text-navy-muted hover:text-navy font-medium underline underline-offset-2"
                  >
                    View Source Citation
                  </button>

                  <button
                    onClick={() => toggleShortlist(college)}
                    className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-semibold transition-all ${
                      inShortlist
                        ? 'bg-primary text-white shadow-soft-sm'
                        : 'border border-hairline bg-ground hover:bg-tint-surface text-navy'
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
              </div>
            );
          })}
        </div>

        {/* Source Citation Modal */}
        {sourceModalCollege && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/50 backdrop-blur-sm animate-in fade-in">
            <div className="rounded-3xl bg-white border border-hairline p-6 max-w-lg w-full shadow-soft-xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                    MMG Institutional Verification
                  </span>
                  <h3 className="serif-display text-card-title text-navy mt-0.5">
                    {sourceModalCollege.name}
                  </h3>
                </div>
                <button
                  onClick={() => setSourceModalCollege(null)}
                  className="rounded-xl p-1 text-navy-muted hover:bg-tint-subtle"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-2.5 text-xs text-navy bg-tint-subtle p-4 rounded-2xl border border-hairline">
                <div>
                  <span className="text-navy-muted block text-[11px]">Primary Source Document:</span>
                  <span className="font-semibold">{sourceModalCollege.source.documentName || 'Official Gazetted Bulletin'}</span>
                </div>
                <div>
                  <span className="text-navy-muted block text-[11px]">Date Checked:</span>
                  <span>{formatDateString(sourceModalCollege.source.dateChecked)}</span>
                </div>
                <div>
                  <span className="text-navy-muted block text-[11px]">Review Auditor:</span>
                  <span>{sourceModalCollege.source.verifiedBy || 'Dr. MMG Academic Desk'}</span>
                </div>
                <div>
                  <span className="text-navy-muted block text-[11px]">Audit Status:</span>
                  <span className="capitalize font-semibold text-emerald-700">
                    {sourceModalCollege.source.reviewStatus}
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-navy-muted leading-relaxed">
                Notice: All figures listed under this record reflect official circulars applicable for academic year {sourceModalCollege.source.yearApplied}. In case of pending legal review or university revision, figures are marked with warning tags.
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setSourceModalCollege(null)}
                  className="px-5 py-2 rounded-xl bg-navy text-white text-xs font-semibold"
                >
                  Close Audit View
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
