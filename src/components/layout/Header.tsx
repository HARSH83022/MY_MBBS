'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { GraduationCap, Globe, Compass, Scale, ShieldCheck, Menu, X, PhoneCall, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleOpenConsultation = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('mmg-open-consultation'));
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-hairline/80 bg-ground/90 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group focus:outline-none">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-soft-sm group-hover:scale-105 transition-transform">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="serif-display text-2xl font-bold tracking-tight text-navy">
                My MBBS Guide
              </span>
              <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary uppercase tracking-wider">
                MMG
              </span>
            </div>
            <p className="hidden sm:block text-[11px] font-medium text-navy-muted">
              Counselling with Integrity & Verified Evidence
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-2">
          <Link
            href="/mbbs-in-india"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-navy hover:text-primary rounded-xl hover:bg-tint-subtle transition-colors"
          >
            <Compass className="h-4 w-4 text-primary" />
            <span>MBBS in India</span>
          </Link>
          <Link
            href="/mbbs-abroad"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-navy hover:text-primary rounded-xl hover:bg-tint-subtle transition-colors"
          >
            <Globe className="h-4 w-4 text-primary" />
            <span>MBBS Abroad</span>
          </Link>
          <Link
            href="/compare"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-navy hover:text-primary rounded-xl hover:bg-tint-subtle transition-colors"
          >
            <Scale className="h-4 w-4 text-primary" />
            <span>Compare Colleges</span>
          </Link>
          <a
            href="/#trust-section"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-navy-muted hover:text-navy rounded-xl hover:bg-tint-subtle transition-colors"
          >
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Data Integrity</span>
          </a>
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2.5">
          {/* Night Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex items-center gap-1.5 rounded-2xl border border-hairline bg-ground/90 px-3 py-2 text-xs font-semibold text-navy hover:bg-tint-subtle transition-all shadow-soft-sm active:scale-95"
            aria-label={`Switch to ${theme === 'light' ? 'Night' : 'Day'} Theme`}
            title={`Switch to ${theme === 'light' ? 'Night' : 'Day'} Theme`}
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-4 w-4 text-primary" />
                <span className="hidden sm:inline font-medium">Night Theme</span>
              </>
            ) : (
              <>
                <Sun className="h-4 w-4 text-blue-300" />
                <span className="hidden sm:inline font-medium">Day Theme</span>
              </>
            )}
          </button>

          {/* Primary Signal Conversion Button */}
          <button
            onClick={handleOpenConsultation}
            className="btn-signal inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm shadow-soft-sm hover:shadow-signal-glow active:scale-95"
          >
            <PhoneCall className="h-4 w-4 text-white" />
            <span>Free Consultation</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-hairline text-navy hover:bg-tint-subtle"
            aria-label="Open navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-hairline bg-ground p-5 shadow-soft-lg space-y-3">
          <Link
            href="/mbbs-in-india"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-tint-subtle text-navy font-medium text-sm"
          >
            <Compass className="h-4 w-4 text-primary" />
            <span>MBBS in India</span>
          </Link>
          <Link
            href="/mbbs-abroad"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-tint-subtle text-navy font-medium text-sm"
          >
            <Globe className="h-4 w-4 text-primary" />
            <span>MBBS Abroad</span>
          </Link>
          <Link
            href="/compare"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-tint-subtle text-navy font-medium text-sm"
          >
            <Scale className="h-4 w-4 text-primary" />
            <span>Compare Colleges</span>
          </Link>
          <a
            href="/#trust-section"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-tint-subtle text-navy-muted font-medium text-sm"
          >
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Data Integrity</span>
          </a>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={toggleTheme}
              className="flex items-center justify-between p-3 rounded-xl border border-hairline bg-tint-subtle text-navy font-medium text-sm"
            >
              <span>Appearance</span>
              <div className="flex items-center gap-1.5 font-semibold text-xs">
                {theme === 'light' ? (
                  <>
                    <Moon className="h-4 w-4 text-primary" />
                    <span>Night Theme</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-4 w-4 text-blue-300" />
                    <span>Day Theme</span>
                  </>
                )}
              </div>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleOpenConsultation();
              }}
              className="btn-signal w-full justify-center flex items-center gap-2 rounded-2xl py-3 text-sm shadow-soft-sm"
            >
              <PhoneCall className="h-4 w-4 text-white" />
              <span>Free Consultation</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
