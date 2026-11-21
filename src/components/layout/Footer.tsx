import React from 'react';
import Link from 'next/link';
import { GraduationCap, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-tint-subtle/80 dark:bg-[#02050e] transition-colors duration-300 pt-16 pb-12">
      <div className="container mx-auto">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-hairline">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white shadow-soft-sm">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="serif-display text-xl font-bold text-navy">
                My MBBS Guide
              </span>
            </div>
            <p className="text-xs text-navy-muted leading-relaxed">
              Empowering Indian NEET aspirants and their parents with verified regulatory citations,
              transparent college fee structures, and personalized 1:1 counselling.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-700 font-medium">
              <ShieldCheck className="h-4 w-4" />
              <span>100% Audited Regulatory Compliance</span>
            </div>
          </div>

          {/* Quick Links: India */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
              MBBS in India
            </h4>
            <ul className="space-y-2 text-xs text-navy-muted">
              <li>
                <Link href="/mbbs-in-india" className="hover:text-primary transition-colors">
                  All India Quota (AIQ 15%)
                </Link>
              </li>
              <li>
                <Link href="/mbbs-in-india" className="hover:text-primary transition-colors">
                  State Quotas (Karnataka, UP, TN, MH)
                </Link>
              </li>
              <li>
                <Link href="/mbbs-in-india" className="hover:text-primary transition-colors">
                  Deemed Universities Fee Matrix
                </Link>
              </li>
              <li>
                <Link href="/mbbs-in-india" className="hover:text-primary transition-colors">
                  Mandatory Service Bond Audit
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links: Abroad */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
              MBBS Abroad
            </h4>
            <ul className="space-y-2 text-xs text-navy-muted">
              <li>
                <Link href="/mbbs-abroad" className="hover:text-primary transition-colors">
                  NMC 2021 Gazette Verification
                </Link>
              </li>
              <li>
                <Link href="/mbbs-abroad" className="hover:text-primary transition-colors">
                  Kazakhstan & Uzbekistan Medical Hubs
                </Link>
              </li>
              <li>
                <Link href="/mbbs-abroad" className="hover:text-primary transition-colors">
                  Georgia (ECTS & USMLE Track)
                </Link>
              </li>
              <li>
                <Link href="/mbbs-abroad" className="hover:text-primary transition-colors">
                  Philippines & European English Medium
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / Advisory Desk */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
              Advisory Desk
            </h4>
            <ul className="space-y-2 text-xs text-navy-muted">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>Connaught Place, New Delhi & Indiranagar, Bengaluru</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span>+91 11 4084 8900 / +91 98210 11200</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span>advisory@mymbbsguide.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Mandatory Regulatory Disclaimer */}
        <div className="mt-8 rounded-2xl bg-tint-surface dark:bg-[#070e20] border border-hairline p-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-navy-muted">
                Statutory Regulatory Notice
              </span>
              <p className="text-xs text-navy font-medium leading-relaxed">
                Guidance only: portal activity is never an official counselling submission or guaranteed allotment.
              </p>
            </div>
            <span className="text-[11px] text-navy-muted whitespace-nowrap">
              © {new Date().getFullYear()} My MBBS Guide. All Rights Reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
