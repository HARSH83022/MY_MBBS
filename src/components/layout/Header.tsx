'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, Compass, Scale, Menu, X, PhoneCall, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeContext';
import BrandLogo from '@/components/layout/BrandLogo';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const navLinkClass = (href: string) =>
    `flex items-center gap-2 px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 ${
      pathname === href
        ? 'bg-primary text-white shadow-sm'
        : 'text-slate-700 dark:text-slate-200 hover:text-primary hover:bg-white/60 dark:hover:bg-white/10'
    }`;

  const handleOpenConsultation = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('mmg-open-consultation'));
    }
  };

  return (
    <header className="sticky top-2 sm:top-4 z-40 w-full px-3 sm:px-6 pointer-events-none transition-all">
      <div className="max-w-5xl mx-auto flex h-[56px] sm:h-[60px] items-center justify-between rounded-full backdrop-blur-2xl bg-white/75 dark:bg-slate-900/80 border border-white/80 dark:border-white/15 shadow-[0_8px_32px_0_rgba(15,23,42,0.08)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] px-3.5 sm:px-5 pointer-events-auto">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center group focus:outline-none shrink-0" aria-label="My MBBS Guide home">
          <BrandLogo className="h-[34px] sm:h-[40px] w-auto text-navy dark:text-white transition-colors" />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1.5 p-1 rounded-full bg-slate-100/60 dark:bg-slate-800/60 border border-slate-200/50 dark:border-white/5 backdrop-blur-md">
          <Link
            href="/mbbs-in-india"
            className={navLinkClass('/mbbs-in-india')}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>MBBS in India</span>
          </Link>
          <Link
            href="/mbbs-abroad"
            className={navLinkClass('/mbbs-abroad')}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>MBBS Abroad</span>
          </Link>
          <Link
            href="/compare"
            className={navLinkClass('/compare')}
          >
            <Scale className="h-3.5 w-3.5" />
            <span>Compare Colleges</span>
          </Link>
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2">
          {/* Night Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center h-9 w-9 sm:h-9 sm:w-auto sm:px-3 rounded-full border border-slate-200/80 dark:border-white/15 bg-white/80 dark:bg-slate-800/80 text-navy dark:text-white hover:bg-white dark:hover:bg-slate-700 transition-all shadow-sm active:scale-95"
            aria-label={`Switch to ${theme === 'light' ? 'Night' : 'Day'} Theme`}
            title={`Switch to ${theme === 'light' ? 'Night' : 'Day'} Theme`}
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-3.5 w-3.5 text-primary" />
                <span className="hidden sm:inline font-medium text-xs ml-1.5">Night</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-300" />
                <span className="hidden sm:inline font-medium text-xs ml-1.5">Day</span>
              </>
            )}
          </button>

          {/* Primary Signal Conversion Link to Dedicated Strategy Session */}
          <Link
            href="/free-consultation"
            className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-white px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 shrink-0"
            aria-label="Free Consultation"
          >
            <PhoneCall className="h-3.5 w-3.5 text-white" />
            <span>Free Consultation</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 dark:border-white/15 text-navy dark:text-white bg-white/80 dark:bg-slate-800/80 hover:bg-white"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-w-5xl mx-auto mt-2 rounded-3xl backdrop-blur-2xl bg-white/95 dark:bg-slate-900/95 border border-white/80 dark:border-white/15 p-5 shadow-2xl space-y-3 pointer-events-auto">
          <Link
            href="/mbbs-in-india"
            onClick={() => setMobileMenuOpen(false)}
            className={`${navLinkClass('/mbbs-in-india')} w-full py-2.5 px-4`}
          >
            <Compass className="h-4 w-4 text-primary" />
            <span>MBBS in India</span>
          </Link>
          <Link
            href="/mbbs-abroad"
            onClick={() => setMobileMenuOpen(false)}
            className={`${navLinkClass('/mbbs-abroad')} w-full py-2.5 px-4`}
          >
            <Globe className="h-4 w-4 text-primary" />
            <span>MBBS Abroad</span>
          </Link>
          <Link
            href="/compare"
            onClick={() => setMobileMenuOpen(false)}
            className={`${navLinkClass('/compare')} w-full py-2.5 px-4`}
          >
            <Scale className="h-4 w-4 text-primary" />
            <span>Compare Colleges</span>
          </Link>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={toggleTheme}
              className="flex items-center justify-between p-3 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-slate-800/60 text-navy dark:text-white font-medium text-sm"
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
                    <Sun className="h-4 w-4 text-amber-300" />
                    <span>Day Theme</span>
                  </>
                )}
              </div>
            </button>

            <Link
              href="/free-consultation"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full justify-center flex items-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-white py-3 text-sm font-bold shadow-md"
            >
              <PhoneCall className="h-4 w-4 text-white" />
              <span>Free Consultation</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
