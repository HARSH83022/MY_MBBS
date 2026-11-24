import React from 'react';
import MbbsAbroadClient from '@/components/abroad/MbbsAbroadClient';
import abroadColleges from '@/data/colleges-abroad.json';
import { College } from '@/lib/types';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MBBS Abroad | 3D Global Earth Radar & NMC 2021 Gazette Compliant Hubs - My MBBS Guide',
  description:
    'Discover vetted medical universities in Kazakhstan, Uzbekistan, Georgia, Philippines, and Russia with 54-month English medium curriculums, Indian mess facilities, and dated INR conversions.',
};

export default function MbbsAbroadPage() {
  return <MbbsAbroadClient colleges={abroadColleges as College[]} />;
}
