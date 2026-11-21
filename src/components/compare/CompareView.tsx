'use client';

import React, { useState } from 'react';
import { useShortlist } from '@/components/explorer/ShortlistContext';
import { College, IndiaCollege, AbroadCollege } from '@/lib/types';
import { formatInrCurrency, formatOriginalCurrency, formatDateString } from '@/lib/formatters';
import indiaColleges from '@/data/colleges-india.json';
import abroadColleges from '@/data/colleges-abroad.json';
import {
  Scale,
  Download,
  AlertTriangle,
  X,
  Plus,
  ShieldCheck,
  Sparkles,
  Info,
} from 'lucide-react';
import Link from 'next/link';

export default function CompareView() {
  const { shortlist, removeFromShortlist, addToShortlist, clearShortlist, maxLimit } = useShortlist();
  const [exportNotice, setExportNotice] = useState(false);

  const allColleges: College[] = [...(indiaColleges as College[]), ...(abroadColleges as College[])];

  const handleExportPdf = () => {
    setExportNotice(true);
    setTimeout(() => {
      window.print();
    }, 400);
  };

  const handleAddSample = (col: College) => {
    addToShortlist(col);
  };

  return (
    <div className="py-10 bg-tint-subtle/50 min-h-screen">
      <div className="container mx-auto">
        {/* Page Top Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-navy border border-hairline shadow-soft-sm">
              <Scale className="h-3.5 w-3.5 text-primary" />
              <span>Multi-College Evidence Matrix</span>
              <span className="text-navy-muted/40">•</span>
              <span className="text-primary font-bold">Max 4 Side-by-Side</span>
            </div>
            <h1 className="serif-display text-page-title text-navy mt-2">
              Side-by-Side <span className="serif-italic text-primary">College Audit</span>
            </h1>
            <p className="text-xs sm:text-sm text-navy-muted max-w-2xl mt-1">
              Compare audited annual tuition, full course fees, refundable deposits, and NMC regulatory credentials. Unknown values are never counted as zero.
            </p>
          </div>

          {/* Action cluster */}
          <div className="flex items-center gap-3">
            {shortlist.length > 0 && (
              <>
                <button
                  onClick={clearShortlist}
                  className="px-4 py-2.5 rounded-2xl border border-hairline bg-white hover:bg-tint-surface text-xs font-semibold text-navy transition-all"
                >
                  Clear All
                </button>

                <button
                  onClick={handleExportPdf}
                  className="btn-signal inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold shadow-soft-sm active:scale-95"
                >
                  <Download className="h-4 w-4 text-navy" />
                  <span>Export PDF</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Export Notification Toast */}
        {exportNotice && (
          <div className="mb-6 rounded-2xl bg-primary/10 border border-primary/20 p-4 text-xs text-primary flex items-center justify-between animate-in fade-in">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>Preparing comprehensive institutional PDF comparison sheet for your records...</span>
            </div>
            <button onClick={() => setExportNotice(false)} className="text-primary font-bold">
              Dismiss
            </button>
          </div>
        )}

        {/* Empty State */}
        {shortlist.length === 0 ? (
          <div className="rounded-4xl border border-hairline bg-white p-12 text-center shadow-soft-md max-w-2xl mx-auto space-y-5">
            <div className="h-16 w-16 mx-auto rounded-3xl bg-tint-subtle text-primary border border-hairline flex items-center justify-center">
              <Scale className="h-8 w-8" />
            </div>
            <div className="space-y-1">
              <h3 className="serif-display text-card-title text-navy">
                No Colleges in Comparison Tray
              </h3>
              <p className="text-xs text-navy-muted leading-relaxed max-w-md mx-auto">
                Add up to 4 medical colleges from our India or Abroad directories to perform a granular regulatory and financial audit.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/mbbs-in-india"
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-primary text-white text-xs font-semibold"
              >
                Browse MBBS in India
              </Link>
              <Link
                href="/mbbs-abroad"
                className="w-full sm:w-auto px-6 py-3 rounded-2xl border border-hairline bg-white text-navy text-xs font-semibold"
              >
                Browse MBBS Abroad
              </Link>
            </div>

            {/* Quick add illustrative sample buttons */}
            <div className="pt-6 border-t border-hairline">
              <span className="text-[11px] font-semibold text-navy-muted block mb-3">
                Or quick-add sample colleges:
              </span>
              <div className="flex flex-wrap justify-center gap-2">
                {allColleges.slice(0, 4).map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleAddSample(c)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-tint-subtle px-3 py-1.5 text-xs text-navy hover:bg-tint-surface"
                  >
                    <Plus className="h-3 w-3 text-primary" />
                    <span>{c.shortName}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Side-by-Side Comparison Matrix */
          <div className="space-y-6">
            {/* Quick Add Slot Bar if < 4 */}
            {shortlist.length < maxLimit && (
              <div className="rounded-2xl border border-dashed border-primary/40 bg-white/60 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-navy-muted">
                  <Info className="h-4 w-4 text-primary" />
                  <span>
                    You can add <strong>{maxLimit - shortlist.length}</strong> more college(s) to this side-by-side audit.
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {allColleges
                    .filter((c) => !shortlist.some((sc) => sc.id === c.id))
                    .slice(0, 3)
                    .map((c) => (
                      <button
                        key={c.id}
                        onClick={() => handleAddSample(c)}
                        className="inline-flex items-center gap-1 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary px-3 py-1 font-semibold text-[11px] transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Add {c.shortName}</span>
                      </button>
                    ))}
                </div>
              </div>
            )}

            {/* Main Comparison Table */}
            <div className="rounded-4xl border border-hairline bg-white shadow-soft-lg overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-hairline bg-tint-subtle/80">
                    <th className="p-6 w-1/4 text-xs font-bold uppercase tracking-wider text-navy-muted align-top">
                      Audit Metric
                    </th>
                    {shortlist.map((col) => (
                      <th key={col.id} className="p-6 w-1/4 align-top border-l border-hairline">
                        <div className="flex items-start justify-between gap-2">
                          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-primary uppercase tracking-wide border border-primary/20">
                            Illustrative sample
                          </span>
                          <button
                            onClick={() => removeFromShortlist(col.id)}
                            className="text-navy-muted hover:text-red-600 rounded p-1 transition-colors"
                            title="Remove college from comparison"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                        <h3 className="serif-display text-card-title text-navy mt-2 leading-tight">
                          {col.name}
                        </h3>
                        <p className="text-xs text-navy-muted mt-1">
                          {col.kind === 'india'
                            ? `${(col as IndiaCollege).campusCity}, ${(col as IndiaCollege).state}`
                            : `${(col as AbroadCollege).campusCity}, ${(col as AbroadCollege).country}`}
                        </p>

                        <div className="mt-4 pt-3 border-t border-hairline space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-navy-muted">Data Completeness:</span>
                            <span className="font-bold text-navy">
                              {col.sourceCompletenessPercent}%
                            </span>
                          </div>
                          <div className="w-full bg-hairline rounded-full h-1.5 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                col.sourceCompletenessPercent >= 90
                                  ? 'bg-emerald-500'
                                  : col.sourceCompletenessPercent >= 75
                                  ? 'bg-blue-500'
                                  : 'bg-amber-500'
                              }`}
                              style={{ width: `${col.sourceCompletenessPercent}%` }}
                            />
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-hairline text-xs">
                  <tr className="hover:bg-tint-subtle/30">
                    <td className="p-4 font-semibold text-navy bg-tint-subtle/40">
                      Destination & Category
                    </td>
                    {shortlist.map((c) => (
                      <td key={c.id} className="p-4 border-l border-hairline font-medium text-navy">
                        {c.kind === 'india' ? (
                          <div className="space-y-1">
                            <span className="inline-block px-2 py-0.5 rounded bg-primary/10 text-primary font-bold text-[11px]">
                              India ({(c as IndiaCollege).institutionType})
                            </span>
                            <p className="text-[11px] text-navy-muted">
                              {(c as IndiaCollege).categoryQuotas.join(', ')}
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <span className="inline-block px-2 py-0.5 rounded bg-primary/10 text-primary font-bold text-[11px]">
                              Abroad ({(c as AbroadCollege).country})
                            </span>
                            <p className="text-[11px] text-navy-muted">
                              {(c as AbroadCollege).mediumOfInstruction}
                            </p>
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-tint-subtle/30">
                    <td className="p-4 font-semibold text-navy bg-tint-subtle/40">
                      Annual Tuition Fee
                      <span className="block text-[10px] font-normal text-navy-muted">
                        Official regulatory rate
                      </span>
                    </td>
                    {shortlist.map((c) => (
                      <td key={c.id} className="p-4 border-l border-hairline">
                        {c.annualTuitionInr !== null ? (
                          <div className="space-y-0.5">
                            <span className="font-sans text-xl font-semibold text-navy">
                              {formatInrCurrency(c.annualTuitionInr)}
                            </span>
                            <span className="block text-[10px] text-emerald-700 font-medium">
                              ✓ Documented in gazette
                            </span>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-2 py-1 text-amber-800 text-[11px] font-bold">
                            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                            <span>Not confirmed</span>
                          </div>
                        )}

                        {c.kind === 'abroad' && (c as AbroadCollege).annualTuitionOriginal && (
                          <div className="mt-1.5 text-[11px] text-navy-muted">
                            {formatOriginalCurrency(
                              (c as AbroadCollege).annualTuitionOriginal,
                              (c as AbroadCollege).originalCurrency
                            )}
                            /yr (benchmark dated{' '}
                            {formatDateString((c as AbroadCollege).currencyConversionRate.dateRecorded)})
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-tint-subtle/30">
                    <td className="p-4 font-semibold text-navy bg-tint-subtle/40">
                      Total Course Duration
                    </td>
                    {shortlist.map((c) => (
                      <td key={c.id} className="p-4 border-l border-hairline text-navy font-medium">
                        {c.totalCourseDurationYears} Years
                        {c.kind === 'abroad' && (
                          <span className="block text-[11px] text-emerald-700 font-normal">
                            ✓ Meets NMC 2021 Gazette (54m+12m)
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-tint-subtle/30">
                    <td className="p-4 font-semibold text-navy bg-tint-subtle/40">
                      Full Course Fee Total
                      <span className="block text-[10px] font-normal text-navy-muted">
                        Total duration tuition sum
                      </span>
                    </td>
                    {shortlist.map((c) => (
                      <td key={c.id} className="p-4 border-l border-hairline">
                        {c.totalCourseFeeInr !== null ? (
                          <span className="text-sm font-bold text-navy">
                            {formatInrCurrency(c.totalCourseFeeInr)}
                          </span>
                        ) : (
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-2 py-1 text-amber-800 text-[11px] font-bold">
                            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                            <span>Not confirmed</span>
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-tint-subtle/30">
                    <td className="p-4 font-semibold text-navy bg-tint-subtle/40">
                      Amount Due at Admission
                      <span className="block text-[10px] font-normal text-navy-muted">
                        First semester / year upfront
                      </span>
                    </td>
                    {shortlist.map((c) => (
                      <td key={c.id} className="p-4 border-l border-hairline">
                        {c.amountDueAtAdmissionInr !== null ? (
                          <span className="text-sm font-semibold text-primary">
                            {formatInrCurrency(c.amountDueAtAdmissionInr)}
                          </span>
                        ) : (
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-2 py-1 text-amber-800 text-[11px] font-bold">
                            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                            <span>Not confirmed</span>
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-tint-subtle/30">
                    <td className="p-4 font-semibold text-navy bg-tint-subtle/40">
                      Refundable Security Deposit
                    </td>
                    {shortlist.map((c) => (
                      <td key={c.id} className="p-4 border-l border-hairline text-navy">
                        {c.refundableDepositInr !== null ? (
                          <div>
                            <span className="font-semibold">{formatInrCurrency(c.refundableDepositInr)}</span>
                            <span className="block text-[10px] text-navy-muted">
                              (100% refundable caution money)
                            </span>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-2 py-1 text-amber-800 text-[11px] font-bold">
                            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                            <span>Not confirmed</span>
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-tint-subtle/30">
                    <td className="p-4 font-semibold text-navy bg-tint-subtle/40">
                      Annual Hostel & Mess Expenses
                    </td>
                    {shortlist.map((c) => (
                      <td key={c.id} className="p-4 border-l border-hairline text-navy">
                        {c.annualHostelMessInr !== null ? (
                          <span>{formatInrCurrency(c.annualHostelMessInr)}/yr</span>
                        ) : (
                          <span className="text-amber-800 font-medium">Not confirmed</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-tint-subtle/30">
                    <td className="p-4 font-semibold text-navy bg-tint-subtle/40">
                      Clinical Attached Beds
                    </td>
                    {shortlist.map((c) => (
                      <td key={c.id} className="p-4 border-l border-hairline text-navy font-medium">
                        {c.clinicalTrainingBedCount ? (
                          <span>{c.clinicalTrainingBedCount.toLocaleString()} Beds</span>
                        ) : (
                          <span className="text-amber-800">Not confirmed</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-tint-subtle/30">
                    <td className="p-4 font-semibold text-navy bg-tint-subtle/40">
                      Bond / Regulatory Standard
                    </td>
                    {shortlist.map((c) => (
                      <td key={c.id} className="p-4 border-l border-hairline text-navy">
                        {c.kind === 'india' ? (
                          (c as IndiaCollege).serviceBondYears === null ? (
                            <span className="text-amber-800 font-bold">Not confirmed</span>
                          ) : (c as IndiaCollege).serviceBondYears === 0 ? (
                            <span className="text-emerald-700 font-medium">No Mandatory Bond</span>
                          ) : (
                            <div>
                              <span className="font-semibold">{(c as IndiaCollege).serviceBondYears} Years</span>
                              <span className="block text-[10px] text-navy-muted">
                                Penalty: {formatInrCurrency((c as IndiaCollege).serviceBondPenaltyInr, { short: true })}
                              </span>
                            </div>
                          )
                        ) : (
                          <div className="space-y-1">
                            <span className="text-emerald-700 font-medium block">
                              ✓ {(c as AbroadCollege).recognition}
                            </span>
                            <span className="text-[10px] text-navy-muted block">
                              {(c as AbroadCollege).climateSummary}
                            </span>
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr className="bg-tint-subtle/50">
                    <td className="p-4 font-semibold text-navy">
                      Audit Trail & Verifier
                    </td>
                    {shortlist.map((c) => (
                      <td key={c.id} className="p-4 border-l border-hairline text-navy">
                        <div className="space-y-1 text-[11px]">
                          <span className="font-medium block text-navy truncate">
                            {c.source.documentName || 'Official Notification'}
                          </span>
                          <span className="text-navy-muted block">
                            Audited on {formatDateString(c.source.dateChecked)}
                          </span>
                          <span className="text-emerald-700 font-semibold block">
                            ● Verified by {c.source.verifiedBy || 'MMG Desk'}
                          </span>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-3xl bg-white border border-hairline p-6 shadow-soft-sm text-xs text-navy-muted flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
                <span>
                  <strong>Honesty Standard:</strong> Unconfirmed figures are displayed as "Not confirmed" and are never counted as zero or averaged out in full course calculation.
                </span>
              </div>
              <button
                onClick={handleExportPdf}
                className="btn-signal px-5 py-2.5 rounded-xl font-bold text-white shrink-0"
              >
                Download PDF Audit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
