'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Globe, Compass, Scale, ShieldCheck, Menu, X, PhoneCall, Moon, Sun, TrendingUp } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const navLinkClass = (href: string) =>
    `flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-xl transition-colors ${
      pathname === href
        ? 'bg-primary/10 text-primary'
        : 'text-navy hover:text-primary hover:bg-tint-subtle'
    }`;

  const handleOpenConsultation = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('mmg-open-consultation'));
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-hairline/80 bg-ground/95 backdrop-blur-xl dark:bg-[#06111F]/95 dark:border-[#1E3658]">
      <div className="container mx-auto flex h-[76px] items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center group focus:outline-none" aria-label="My MBBS Guide home">
          <Image
            src="/my-mbbs-guide-logo.png"
            alt="My MBBS Guide"
            width={595}
            height={272}
            priority
            sizes="(min-width: 640px) 170px, 132px"
            className="h-[54px] w-auto object-contain sm:h-[64px]"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1">
          <Link
            href="/mbbs-in-india"
            className={navLinkClass('/mbbs-in-india')}
          >
            <Compass className="h-4 w-4 text-primary" />
            <span>MBBS in India</span>
          </Link>
          <Link
            href="/mbbs-abroad"
            className={navLinkClass('/mbbs-abroad')}
          >
            <Globe className="h-4 w-4 text-primary" />
            <span>MBBS Abroad</span>
          </Link>
          <Link
            href="/compare"
            className={navLinkClass('/compare')}
          >
            <Scale className="h-4 w-4 text-primary" />
            <span>Compare Colleges</span>
          </Link>
          <Link
            href="/rank-predictor"
            className={navLinkClass('/rank-predictor')}
          >
            <TrendingUp className="h-4 w-4 text-primary" />
            <span>Rank Predictor</span>
          </Link>
          <a
            href="/#trust-section"
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-navy-muted hover:text-navy rounded-xl hover:bg-tint-subtle transition-colors"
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
            className="flex items-center gap-1.5 rounded-2xl border border-hairline bg-ground/90 px-3 py-2 text-xs font-semibold text-navy hover:bg-tint-subtle transition-all shadow-soft-sm active:scale-95 dark:border-[#2A4C73] dark:bg-[#10233D] dark:text-white dark:hover:bg-[#15304F]"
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
            aria-label="Free Consultation"
          >
            <PhoneCall className="h-4 w-4 text-white" />
            <span className="hidden sm:inline">Free Consultation</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-hairline text-navy hover:bg-tint-subtle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-hairline bg-ground p-5 shadow-soft-lg space-y-3">
          <Link
            href="/mbbs-in-india"
            onClick={() => setMobileMenuOpen(false)}
            className={`${navLinkClass('/mbbs-in-india')} w-full`}
          >
            <Compass className="h-4 w-4 text-primary" />
            <span>MBBS in India</span>
          </Link>
          <Link
            href="/mbbs-abroad"
            onClick={() => setMobileMenuOpen(false)}
            className={`${navLinkClass('/mbbs-abroad')} w-full`}
          >
            <Globe className="h-4 w-4 text-primary" />
            <span>MBBS Abroad</span>
          </Link>
          <Link
            href="/compare"
            onClick={() => setMobileMenuOpen(false)}
            className={`${navLinkClass('/compare')} w-full`}
          >
            <Scale className="h-4 w-4 text-primary" />
            <span>Compare Colleges</span>
          </Link>
          <Link
            href="/rank-predictor"
            onClick={() => setMobileMenuOpen(false)}
            className={`${navLinkClass('/rank-predictor')} w-full`}
          >
            <TrendingUp className="h-4 w-4 text-primary" />
            <span>Rank Predictor</span>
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
