'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Globe, Compass, Scale, Menu, X, PhoneCall, Moon, Sun, Sparkles } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeContext';
import BrandLogo from '@/components/layout/BrandLogo';
import RubberSegment from '@/components/ui/RubberSegment';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { value: '/', label: 'Home' },
    { value: '/mbbs-in-india', label: 'MBBS in India', icon: <Compass className="h-3.5 w-3.5" /> },
    { value: '/mbbs-abroad', label: 'MBBS Abroad', icon: <Globe className="h-3.5 w-3.5" /> },
    { value: '/compare', label: 'Compare Colleges', icon: <Scale className="h-3.5 w-3.5" /> },
  ];

  const currentTab = navItems.some((item) => item.value === pathname) ? pathname : '/';

  const handleNavChange = (value: string) => {
    if (value !== pathname) {
      router.push(value);
    }
  };

  const navLinkClass = (href: string) =>
    `flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-2xl transition-all duration-200 ${
      pathname === href
        ? 'bg-primary text-white shadow-sm'
        : 'text-slate-700 dark:text-slate-200 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800'
    }`;

  return (
    <header className="sticky top-2 sm:top-4 z-40 w-full px-3 sm:px-6 pointer-events-none transition-all">
      <div className="max-w-6xl mx-auto flex h-[58px] sm:h-[62px] items-center justify-between rounded-full backdrop-blur-2xl bg-white/95 dark:bg-slate-900/85 border border-slate-200/90 dark:border-white/15 shadow-[0_4px_24px_-2px_rgba(15,23,42,0.12),_0_1px_4px_0_rgba(15,23,42,0.06)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] px-4 sm:px-6 pointer-events-auto transition-all">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center group focus:outline-none shrink-0" aria-label="My MBBS Guide home">
          <BrandLogo className="h-[34px] sm:h-[40px] w-auto text-navy dark:text-white transition-colors" />
        </Link>

        {/* Desktop RubberSegment Tactile Navigation Control */}
        <nav className="hidden lg:flex items-center">
          <RubberSegment
            items={navItems}
            value={currentTab}
            onChange={handleNavChange}
            size="sm"
            radius={9999}
            inset={2}
            stretch={85}
            squash={3}
            glide={65}
            draggable
            equalSlots={false}
            trackColor={theme === 'dark' ? 'rgba(15, 23, 42, 0.75)' : '#E2E8F0'}
            thumbColor="#2563EB"
            textColor={theme === 'dark' ? '#94a3b8' : '#0F172A'}
            activeTextColor="#ffffff"
            className="shadow-inner border border-slate-300/80 dark:border-white/10"
            aria-label="Main Navigation"
          />
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2.5">
          {/* Night Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center h-9 w-9 sm:h-9 sm:w-auto sm:px-3 rounded-full border border-slate-200/90 dark:border-white/15 bg-slate-100/90 dark:bg-slate-800/80 text-navy dark:text-white hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-all shadow-sm active:scale-95"
            aria-label={`Switch to ${theme === 'light' ? 'Night' : 'Day'} Theme`}
            title={`Switch to ${theme === 'light' ? 'Night' : 'Day'} Theme`}
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-3.5 w-3.5 text-primary stroke-[2.2]" />
                <span className="hidden sm:inline font-semibold text-xs ml-1.5 text-slate-700">Night</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-300 stroke-[2.2]" />
                <span className="hidden sm:inline font-semibold text-xs ml-1.5 text-slate-200">Day</span>
              </>
            )}
          </button>

          {/* Primary Signal Conversion Link to Dedicated Strategy Session */}
          <Link
            href="/free-consultation"
            className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-white px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold shadow-[0_2px_12px_rgba(37,99,235,0.35)] hover:shadow-lg transition-all active:scale-95 shrink-0"
            aria-label="Free Consultation"
          >
            <PhoneCall className="h-3.5 w-3.5 text-white" />
            <span>Free Consultation</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 dark:border-white/15 text-navy dark:text-white bg-slate-100/90 dark:bg-slate-800/80 hover:bg-white"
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
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`${navLinkClass('/')} w-full py-2.5 px-4`}
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Home</span>
          </Link>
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
        </div>
      )}
    </header>
  );
}
