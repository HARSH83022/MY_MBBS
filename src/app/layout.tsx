import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/theme/ThemeContext';
import { ShortlistProvider } from '@/components/explorer/ShortlistContext';
import ExamAlertRibbon from '@/components/layout/ExamAlertRibbon';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ShortlistTray from '@/components/layout/ShortlistTray';
import TalkToMMGModal from '@/components/layout/TalkToMMGModal';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'My MBBS Guide (MMG) | Understand your MBBS options & decide your next step',
  icons: {
    icon: '/my-mbbs-guide-emblem.png',
    shortcut: '/my-mbbs-guide-emblem.png',
    apple: '/my-mbbs-guide-emblem.png',
  },
  description:
    'Calm, evidence-based NEET and MBBS counselling for Indian families. Verified tuition fees, NMC 2021 Gazette compliance, and institutional service bond audits for MBBS in India & Abroad.',
  metadataBase: new URL('https://mymbbsguide.com'),
  openGraph: {
    title: 'My MBBS Guide | Transparent MBBS & NEET Advisory',
    description:
      'Understand your MBBS options and decide your next step. Verified figures, gazette citations, and zero false promises.',
    url: 'https://mymbbsguide.com',
    siteName: 'My MBBS Guide',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'My MBBS Guide | Trusted Medical Counselling',
    description: 'Evidence-based NEET guidance for MBBS in India & Abroad.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'My MBBS Guide (MMG)',
    url: 'https://mymbbsguide.com',
    logo: 'https://mymbbsguide.com/my-mbbs-guide-logo.png',
    description:
      'Evidence-based medical education counselling firm guiding Indian NEET aspirants across India and accredited overseas medical universities.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'New Delhi',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-11-4084-8900',
      contactType: 'Advisory and Admissions Support',
      areaServed: 'IN',
      availableLanguage: ['English'],
    },
    sameAs: [
      'https://twitter.com/mymbbsguide',
      'https://linkedin.com/company/mymbbsguide',
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('mmg_theme');if(t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-ground text-navy transition-colors duration-300 antialiased selection:bg-signal selection:text-navy">
        <ThemeProvider>
          <ShortlistProvider>
            {/* Live Exam Alert Ribbon */}
            <ExamAlertRibbon />

            {/* Sticky Navigation Header */}
            <Header />

            {/* Main Content Area */}
            <main className="flex-1">{children}</main>

            {/* Shortlist Floating Tray */}
            <ShortlistTray />

            {/* Floating Talk to MMG Launcher & Chat Modal */}
            <TalkToMMGModal />

            {/* Authoritative Footer */}
            <Footer />
          </ShortlistProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
