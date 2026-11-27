'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUp, Phone, Mail, MessageCircle } from 'lucide-react';
import BrandLogo from '@/components/layout/BrandLogo';

export default function Footer() {
  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-hidden pt-8 select-text">
      {/* Signature Elevated Card with Rounded Top Corners - Deep Midnight Navy Theme */}
      <div className="relative w-full bg-gradient-to-b from-[#091B33] via-[#061325] to-[#030914] text-white rounded-t-[36px] sm:rounded-t-[48px] lg:rounded-t-[56px] border-t border-slate-700/50 dark:border-white/10 shadow-[0_-16px_50px_rgba(3,9,20,0.5)] px-6 sm:px-12 lg:px-16 pt-12 pb-10 sm:pt-16 sm:pb-12">
        
        {/* Subtle ambient gradient mesh for depth */}
        <div
          className="pointer-events-none absolute top-0 left-1/4 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.12),transparent_70%)] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto space-y-12 sm:space-y-16">
          
          {/* =========================================================
              TOP SECTION: Value Prop + CTA (Left) & Nav Columns (Right)
             ========================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* Left: Value Proposition & White Pill CTA (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <BrandLogo className="h-9 sm:h-10 w-auto text-white" />
                <span className="text-xs font-mono font-bold tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 px-3 py-1 rounded-full">
                  100% Broker-Free
                </span>
              </div>

              <p className="text-sm sm:text-base md:text-lg text-slate-300 font-medium leading-relaxed max-w-xl">
                Ready to plan your medical career with absolute certainty? My MBBS Guide replaces broker rumors with official state DME circulars, verifiable hospital bed counts, and direct 1:1 doctor advisory.
              </p>

              <div>
                <Link
                  href="/free-consultation"
                  className="group inline-flex items-center gap-3.5 bg-white text-slate-950 font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-lg hover:shadow-2xl hover:bg-slate-100 hover:scale-[1.02] active:scale-95 transition-all"
                >
                  <span>Book 1:1 Confidential Counseling</span>
                  <span className="h-7 w-7 rounded-full bg-[#2563EB] text-white flex items-center justify-center transition-transform group-hover:translate-x-1 shadow-sm">
                    <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Right: Dual Navigation Columns (5 cols) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-8 pt-2">
              {/* Column 1: Portals (Cyan Accent) */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-extrabold uppercase tracking-widest text-[#38BDF8]">
                  Admissions
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-400 font-medium">
                  <li>
                    <Link href="/mbbs-in-india" className="hover:text-white hover:underline transition-colors">
                      MBBS in India (15% AIQ)
                    </Link>
                  </li>
                  <li>
                    <Link href="/mbbs-in-india" className="hover:text-white hover:underline transition-colors">
                      State Domicile (85%)
                    </Link>
                  </li>
                  <li>
                    <Link href="/mbbs-abroad" className="hover:text-white hover:underline transition-colors">
                      MBBS Abroad (NMC 2021)
                    </Link>
                  </li>
                  <li>
                    <Link href="/compare" className="hover:text-white hover:underline transition-colors">
                      College Comparator
                    </Link>
                  </li>
                  <li>
                    <Link href="/#compass" className="hover:text-white hover:underline transition-colors">
                      NEET Score Compass
                    </Link>
                  </li>
                  <li>
                    <Link href="/#telemetry" className="hover:text-white hover:underline transition-colors">
                      Clinical Bed Registry
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 2: Statutory (Brand Magenta Accent) */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-extrabold uppercase tracking-widest text-[#E879F9]">
                  Regulatory
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-400 font-medium">
                  <li>
                    <Link href="/mbbs-in-india" className="hover:text-white hover:underline transition-colors">
                      NMC Act 2019 § 14
                    </Link>
                  </li>
                  <li>
                    <Link href="/mbbs-abroad" className="hover:text-white hover:underline transition-colors">
                      FMGL Regulations 2021
                    </Link>
                  </li>
                  <li>
                    <Link href="/mbbs-in-india" className="hover:text-white hover:underline transition-colors">
                      State DME Fee Circulars
                    </Link>
                  </li>
                  <li>
                    <Link href="/free-consultation" className="hover:text-white hover:underline transition-colors">
                      Zero-Broker Charter
                    </Link>
                  </li>
                  <li>
                    <Link href="/free-consultation" className="hover:text-white hover:underline transition-colors">
                      Statutory Privacy Vault
                    </Link>
                  </li>
                  <li>
                    <Link href="/#faq" className="hover:text-white hover:underline transition-colors">
                      Counselling FAQs
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

          </div>

          {/* =========================================================
              MIDDLE SECTION: Giant "Reach Out To Us" & Contact Dossier
             ========================================================= */}
          <div className="border-t border-slate-800/80 pt-10 sm:pt-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              
              {/* Left: Giant "Reach Out To Us" Display Headline */}
              <div className="lg:col-span-7">
                <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.5vw] font-black uppercase tracking-tight text-white leading-[0.92] select-none [text-shadow:_0_0_30px_rgba(255,255,255,0.12)]">
                  Reach<br />Out To Us
                </h2>
              </div>

              {/* Right: Contact & Location Dossier */}
              <div className="lg:col-span-5 space-y-3.5 text-xs sm:text-sm text-slate-300 font-medium">
                <div>
                  <h4 className="font-extrabold text-white text-sm sm:text-base">
                    New Delhi &amp; Bengaluru
                  </h4>
                  <p className="text-slate-300">
                    Barakhamba Road, Connaught Place, New Delhi 110001
                  </p>
                  <p className="text-slate-300">
                    Indiranagar 100ft Road, Bengaluru 560038
                  </p>
                  <p className="text-slate-400 font-mono text-[11px] sm:text-xs mt-0.5">
                    Mon – Sat: 9:30 am – 7:30 pm (IST)
                  </p>
                </div>

                <div className="pt-1">
                  <a
                    href="mailto:advisory@mymbbsguide.com"
                    className="font-bold text-[#38BDF8] hover:text-sky-300 underline underline-offset-4 transition-colors"
                  >
                    advisory@mymbbsguide.com
                  </a>
                  <p className="text-slate-300 font-mono text-xs mt-1">
                    +91 11 4084 8900 &bull; +91 98210 11200
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* =========================================================
              BOTTOM SECTION: Legal Bar & Action / Social Buttons
             ========================================================= */}
          <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-medium text-slate-400">
            <div>
              &copy; {currentYear} My MBBS Guide (MMG). All statutory rights reserved.
            </div>

            {/* Social / Action Circle Buttons */}
            <div className="flex items-center gap-2.5">
              {/* WhatsApp */}
              <a
                href="https://wa.me/919821011200"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp MMG Advisory"
                className="h-9 w-9 rounded-full bg-slate-800/90 text-slate-200 border border-slate-700/60 hover:bg-emerald-600 hover:text-white hover:border-emerald-500 hover:scale-105 active:scale-95 flex items-center justify-center transition-all shadow-sm"
              >
                <MessageCircle className="h-4 w-4" />
              </a>

              {/* Phone */}
              <a
                href="tel:+911140848900"
                aria-label="Call Advisory Desk"
                className="h-9 w-9 rounded-full bg-slate-800/90 text-slate-200 border border-slate-700/60 hover:bg-blue-600 hover:text-white hover:border-blue-500 hover:scale-105 active:scale-95 flex items-center justify-center transition-all shadow-sm"
              >
                <Phone className="h-4 w-4" />
              </a>

              {/* Mail */}
              <a
                href="mailto:advisory@mymbbsguide.com"
                aria-label="Email Advisory Desk"
                className="h-9 w-9 rounded-full bg-slate-800/90 text-slate-200 border border-slate-700/60 hover:bg-[#9A1B8E] hover:text-white hover:border-[#9A1B8E] hover:scale-105 active:scale-95 flex items-center justify-center transition-all shadow-sm"
              >
                <Mail className="h-4 w-4" />
              </a>

              {/* Back to top */}
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll to top of page"
                className="h-9 w-9 rounded-full bg-slate-800/90 text-slate-200 border border-slate-700/60 hover:bg-sky-600 hover:text-white hover:border-sky-500 hover:scale-105 active:scale-95 flex items-center justify-center transition-all shadow-sm ml-1"
                title="Back to top"
              >
                <ArrowUp className="h-4 w-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
