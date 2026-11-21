import React from 'react';
import ExplorerView from '@/components/explorer/ExplorerView';
import abroadColleges from '@/data/colleges-abroad.json';
import { College } from '@/lib/types';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MBBS Abroad | NMC 2021 Gazette Compliant Medical Hubs - My MBBS Guide',
  description:
    'Discover vetted medical universities in Kazakhstan, Uzbekistan, Georgia, Philippines, and Russia with 54-month English medium curriculums, Indian mess facilities, and dated INR conversions.',
};

export default function MbbsAbroadPage() {
  return <ExplorerView kind="abroad" colleges={abroadColleges as College[]} />;
}
