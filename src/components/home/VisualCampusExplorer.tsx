'use client';

import React, { useState } from 'react';
import {
  Building2,
  MapPin,
  Bed,
  DollarSign,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Utensils,
  Plane,
  Eye,
  X,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';

interface CollegeShowcase {
  id: string;
  name: string;
  category: 'india' | 'central-asia' | 'europe';
  location: string;
  type: string;
  imageUrl: string;
  beds: string;
  occupancy: string;
  tuitionInr: string;
  tuitionOriginal: string;
  duration: string;
  highlights: string[];
  messAvailable: boolean;
  linkUrl: string;
}

const COLLEGES: CollegeShowcase[] = [
  {
    id: 'apex-bangalore',
    name: 'Apex Institute of Medical Sciences',
    category: 'india',
    location: 'Bengaluru, Karnataka',
    type: 'Private Medical College (KEA Centralized)',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    beds: '1,150 Beds',
    occupancy: '82% Daily Occupancy',
    tuitionInr: '₹10,92,811 / yr (KEA Quota)',
    tuitionOriginal: 'Govt Seats: ₹13,610 / yr',
    duration: '4.5 Yrs + 1 Yr Rotating Internship',
    highlights: [
      '1,150-bed attached multi-specialty teaching complex',
      'Audited fee circular published by Karnataka Examinations Authority',
      'Comprehensive robotic surgery observation units',
    ],
    messAvailable: true,
    linkUrl: '/mbbs-in-india',
  },
  {
    id: 'almaty-central',
    name: 'Al-Farabi Kazakh National University',
    category: 'central-asia',
    location: 'Almaty, Kazakhstan (3h 15m Flight)',
    type: 'Premier National Medical University',
    imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
    beds: '2,400+ Beds',
    occupancy: '88% Regional Clinical Flow',
    tuitionInr: '₹3,55,000 / yr ($4,200)',
    tuitionOriginal: '$4,200 / yr fixed USD',
    duration: '54 Mo English + 12 Mo Hospital Rotation',
    highlights: [
      'Strictly NMC 2021 Gazette compliant 5.8-year English MD curriculum',
      'Clinical rotations across 8 affiliated city hospital complexes',
      'Dedicated on-campus Indian mess managed by seasoned Indian cooks',
    ],
    messAvailable: true,
    linkUrl: '/mbbs-abroad',
  },
  {
    id: 'sechenov-moscow',
    name: 'Sechenov First Moscow State Medical University',
    category: 'europe',
    location: 'Moscow, Russia (6h Flight)',
    type: 'Historic National Research Medical University',
    imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=800&q=80',
    beds: '2,800+ Beds',
    occupancy: '90% Multi-Specialty Flow',
    tuitionInr: '₹3,80,000 / yr ($4,500)',
    tuitionOriginal: '$4,500 / yr fixed USD',
    duration: '6-Year European ECTS MD Program',
    highlights: [
      '265+ years medical heritage with direct bilateral accord with India',
      'Tertiary clinical center with state-of-the-art organ transplant wards',
      'Active Indian student association & separate international dormitories',
    ],
    messAvailable: true,
    linkUrl: '/mbbs-abroad',
  },
  {
    id: 'tbilisi-state',
    name: 'Tbilisi State Medical University',
    category: 'europe',
    location: 'Tbilisi, Georgia (6h 30m Flight)',
    type: 'European Candidate State Medical University',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    beds: '850+ Beds',
    occupancy: '78% European Ward Flow',
    tuitionInr: '₹4,20,000 / yr ($5,000)',
    tuitionOriginal: '$5,000 / yr fixed USD',
    duration: '360 ECTS Credits (6-Year MD)',
    highlights: [
      'USMLE Step-1 & Step-2 integrated clinical simulation modules',
      'European Higher Education Area (EHEA) Bologna process standard',
      'Safe European capital city with growing Indian student community',
    ],
    messAvailable: true,
    linkUrl: '/mbbs-abroad',
  },
];

export default function VisualCampusExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalCollege, setActiveModalCollege] = useState<CollegeShowcase | null>(null);

  const filteredColleges =
    selectedCategory === 'all'
      ? COLLEGES
      : COLLEGES.filter((c) => c.category === selectedCategory);

  return (
    <section className="py-16 sm:py-24 bg-transparent dark:bg-transparent text-navy dark:text-white transition-colors duration-300 relative border-t border-slate-200/40 dark:border-white/5">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 dark:bg-slate-900 px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-wider text-primary border border-slate-200 dark:border-white/10">
              <span>[ // 02 · VISUAL CAMPUS & CLINICAL INFRASTRUCTURE ]</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy dark:text-white leading-[1.12]">
              Real campuses. Real hospital beds. Audited on-site.
            </h2>
            <p className="text-sm sm:text-base text-navy-muted dark:text-slate-300 font-normal">
              Explore audited medical institutions across India and verified foreign corridors with concrete bed occupancy and fee schedules.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 shrink-0">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-white dark:bg-slate-800 text-primary dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-navy dark:hover:text-white'
              }`}
            >
              All Hubs
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('india')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
                selectedCategory === 'india'
                  ? 'bg-white dark:bg-slate-800 text-[#D97706] dark:text-[#FBBF24] shadow-sm'
                  : 'text-slate-500 hover:text-navy dark:hover:text-white'
              }`}
            >
              India (AIQ/State)
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('central-asia')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
                selectedCategory === 'central-asia'
                  ? 'bg-white dark:bg-slate-800 text-[#0D9488] dark:text-[#2DD4BF] shadow-sm'
                  : 'text-slate-500 hover:text-navy dark:hover:text-white'
              }`}
            >
              Kazakhstan (3h)
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('europe')}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
                selectedCategory === 'europe'
                  ? 'bg-white dark:bg-slate-800 text-[#9333EA] dark:text-[#C084FC] shadow-sm'
                  : 'text-slate-500 hover:text-navy dark:hover:text-white'
              }`}
            >
              Russia / Georgia
            </button>
          </div>
        </div>

        {/* 4 Rich Visual Campus Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredColleges.map((college) => (
            <div
              key={college.id}
              className="group rounded-3xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/90 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Visual Campus Photography Header */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                  <img
                    src={college.imageUrl}
                    alt={college.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 filter brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

                  {/* Bed capacity badge */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
                      <Bed className="w-3 h-3" />
                      {college.beds}
                    </span>
                  </div>

                  {/* Location badge */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white font-mono">
                    <span className="flex items-center gap-1 truncate drop-shadow-md">
                      <MapPin className="w-3 h-3 text-[#FDBA12]" />
                      {college.location}
                    </span>
                    {college.messAvailable && (
                      <span className="flex items-center gap-1 text-[#FDBA12] bg-black/50 px-2 py-0.5 rounded-md backdrop-blur-sm border border-white/10 text-[10px]">
                        <Utensils className="w-2.5 h-2.5" />
                        Indian Mess
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-3">
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                      {college.type}
                    </span>
                    <h3 className="text-base font-bold text-navy dark:text-white group-hover:text-primary transition-colors leading-snug mt-0.5">
                      {college.name}
                    </h3>
                  </div>

                  {/* Telemetry snippet */}
                  <div className="rounded-xl bg-white dark:bg-slate-950 p-3 border border-slate-200/60 dark:border-white/5 space-y-1.5 text-xs font-mono">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-[10px] uppercase">Tuition:</span>
                      <span className="font-bold text-navy dark:text-white">{college.tuitionInr}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-[10px] uppercase">Hospital:</span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400 text-[11px]">
                        {college.occupancy}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveModalCollege(college)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-navy dark:text-white font-semibold text-xs py-2 px-3 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Dossier</span>
                </button>

                <Link
                  href={college.linkUrl}
                  className="inline-flex items-center justify-center rounded-xl bg-primary text-white hover:bg-primary-dark p-2 transition-colors"
                  title="Explore Destination"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* INTERACTIVE INSPECT MODAL DRAWER */}
      {activeModalCollege && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-[#0C1222] border border-slate-200 dark:border-white/10 overflow-hidden shadow-2xl">
            {/* Modal Header with Image */}
            <div className="relative h-48 w-full bg-slate-900">
              <img
                src={activeModalCollege.imageUrl}
                alt={activeModalCollege.name}
                className="w-full h-full object-cover filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveModalCollege(null)}
                className="absolute top-4 right-4 h-8 w-8 rounded-full bg-black/60 text-white hover:bg-black/90 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="font-mono text-xs text-[#FDBA12] font-bold uppercase">
                  AUDITED ADMISSION DOSSIER
                </span>
                <h3 className="text-xl sm:text-2xl font-bold leading-tight">
                  {activeModalCollege.name}
                </h3>
                <span className="text-xs text-slate-300 font-mono flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3 text-[#1BA9B5]" />
                  {activeModalCollege.location} &bull; {activeModalCollege.type}
                </span>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 font-mono">
                <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-white/5">
                  <span className="text-slate-400 block text-[10px] uppercase">Tuition Fee</span>
                  <span className="font-bold text-navy dark:text-white text-sm block mt-0.5">
                    {activeModalCollege.tuitionInr}
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-white/5">
                  <span className="text-slate-400 block text-[10px] uppercase">Clinical Capacity</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 text-sm block mt-0.5">
                    {activeModalCollege.beds}
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-white/5 col-span-2 sm:col-span-1">
                  <span className="text-slate-400 block text-[10px] uppercase">Duration & Licensure</span>
                  <span className="font-bold text-navy dark:text-white text-xs block mt-0.5">
                    {activeModalCollege.duration}
                  </span>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="space-y-2 pt-2">
                <span className="font-mono text-xs uppercase font-bold text-slate-400 block">
                  Audited Regulatory Parameters:
                </span>
                <div className="space-y-1.5">
                  {activeModalCollege.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-slate-700 dark:text-slate-300 text-xs">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActiveModalCollege(null);
                    if (typeof window !== 'undefined') {
                      window.dispatchEvent(new CustomEvent('mmg-open-consultation'));
                    }
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-white font-semibold text-xs py-3 px-4 shadow-md hover:bg-primary-dark transition-all"
                >
                  <span>Book 1:1 Strategy Call for this College</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
